"use client";

import { useEffect, useMemo, useState } from "react";
import { useSession } from "next-auth/react";
import AddAssignmentModal from "@/components/guru/tugas/add-assignment-modal";

import {
  ClipboardList,
  Search,
  CalendarDays,
  BookOpen,
  Users,
  FileText,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

interface Assignment {
  _id: string;
  title: string;
  description?: string;
  teacherId?: {
    _id: string;
    userId?: {
      _id: string;
      name: string;
      email: string;
    };
  };
  subjectId?: {
    _id: string;
    name: string;
    code?: string;
  };
  classId?: {
    _id: string;
    name: string;
    grade?: string;
    major?: string;
  };
  deadline: string;
  attachments: {
    name: string;
    url: string;
    type: string;
    size?: string;
  }[];
  status: "aktif" | "nonaktif";
  createdAt: string;
}

type FilterStatus = "semua" | "aktif" | "terlambat" | "nonaktif";

function getAssignmentStatus(assignment: Assignment): FilterStatus {
  if (assignment.status === "nonaktif") {
    return "nonaktif";
  }

  if (new Date(assignment.deadline).getTime() < Date.now()) {
    return "terlambat";
  }

  return "aktif";
}

function formatDeadline(deadline: string) {
  return new Date(deadline).toLocaleString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getStatusLabel(status: FilterStatus) {
  switch (status) {
    case "aktif":
      return "Aktif";
    case "terlambat":
      return "Deadline Terlewati";
    case "nonaktif":
      return "Nonaktif";
    default:
      return "Semua";
  }
}

function getStatusStyle(status: FilterStatus) {
  switch (status) {
    case "aktif":
      return "border-amber-500/20 bg-amber-500/10 text-amber-400";
    case "terlambat":
      return "border-red-500/20 bg-red-500/10 text-red-400";
    case "nonaktif":
      return "border-[#292B30] bg-[#292B30]/50 text-[#A4A3A0]";
    default:
      return "border-[#292B30] bg-[#292B30] text-[#A4A3A0]";
  }
}

export default function GuruTugasPage() {
  const { data: session, status: sessionStatus } = useSession();

  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("semua");

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);


  async function fetchAssignments() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/assignments");
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Gagal mengambil data tugas"
        );
      }

      const userId = session?.user?.id;

      const myAssignments = result.data.filter(
        (assignment: Assignment) =>
          assignment.teacherId?.userId?._id === userId
      );

      setAssignments(myAssignments);
    } catch (error) {
      console.error("Fetch Assignments Error:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan saat mengambil data tugas"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (session?.user?.id) {
      fetchAssignments();
    }
  }, [session?.user?.id]);

  // Statistik
  const totalAssignments = assignments.length;

  const activeAssignments = assignments.filter(
    (assignment) => getAssignmentStatus(assignment) === "aktif"
  ).length;

  const overdueAssignments = assignments.filter(
    (assignment) =>
      getAssignmentStatus(assignment) === "terlambat"
  ).length;

  const inactiveAssignments = assignments.filter(
    (assignment) => assignment.status === "nonaktif"
  ).length;

  // Search dan filter
  const filteredAssignments = useMemo(() => {
    return assignments.filter((assignment) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        assignment.title.toLowerCase().includes(keyword) ||
        assignment.description?.toLowerCase().includes(keyword) ||
        assignment.subjectId?.name?.toLowerCase().includes(keyword) ||
        assignment.classId?.name?.toLowerCase().includes(keyword);

      const currentStatus = getAssignmentStatus(assignment);

      const matchesStatus =
        filterStatus === "semua" ||
        currentStatus === filterStatus;

      return matchesSearch && matchesStatus;
    });
  }, [assignments, search, filterStatus]);

  // Urutkan deadline terdekat
  const sortedAssignments = [...filteredAssignments].sort(
    (a, b) =>
      new Date(a.deadline).getTime() -
      new Date(b.deadline).getTime()
  );

  if (sessionStatus === "loading") {
    return (
      <div className="p-6 lg:p-8">
        <p className="text-sm text-[#A4A3A0]">
          Memuat sesi pengguna...
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
            <p className="mb-2 text-sm text-[#6F7072]">
            Guru / Tugas
            </p>

            <h1 className="text-2xl font-semibold tracking-tight text-[#F2F0EA]">
            Tugas & Evaluasi
            </h1>

            <p className="mt-2 text-sm text-[#A4A3A0]">
            Kelola tugas pembelajaran dan pantau deadline tugas siswa.
            </p>
        </div>

        <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#F59E0B] px-4 py-2.5 text-sm font-medium text-black transition hover:bg-[#FFB11B]"
        >
            <ClipboardList size={17} />
            Buat Tugas
        </button>
        </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* Total */}
        <div className="rounded-xl border border-[#292B30] bg-[#111214] p-5">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-[#A4A3A0]">Total Tugas</p>
            <ClipboardList size={18} className="text-[#6F7072]" />
          </div>

          <p className="text-2xl font-semibold text-[#F2F0EA]">
            {loading ? "..." : totalAssignments}
          </p>

          <p className="mt-1 text-xs text-[#6F7072]">
            Seluruh tugas yang dibuat
          </p>
        </div>

        {/* Active */}
        <div className="rounded-xl border border-[#292B30] bg-[#111214] p-5">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-[#A4A3A0]">Tugas Aktif</p>
            <CalendarDays size={18} className="text-amber-400" />
          </div>

          <p className="text-2xl font-semibold text-[#F2F0EA]">
            {loading ? "..." : activeAssignments}
          </p>

          <p className="mt-1 text-xs text-[#6F7072]">
            Belum melewati deadline
          </p>
        </div>

        {/* Overdue */}
        <div className="rounded-xl border border-[#292B30] bg-[#111214] p-5">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-[#A4A3A0]">
              Deadline Terlewati
            </p>
            <AlertCircle size={18} className="text-red-400" />
          </div>

          <p className="text-2xl font-semibold text-[#F2F0EA]">
            {loading ? "..." : overdueAssignments}
          </p>

          <p className="mt-1 text-xs text-[#6F7072]">
            Tugas yang melewati deadline
          </p>
        </div>

        {/* Inactive */}
        <div className="rounded-xl border border-[#292B30] bg-[#111214] p-5">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-[#A4A3A0]">Nonaktif</p>
            <FileText size={18} className="text-[#6F7072]" />
          </div>

          <p className="text-2xl font-semibold text-[#F2F0EA]">
            {loading ? "..." : inactiveAssignments}
          </p>

          <p className="mt-1 text-xs text-[#6F7072]">
            Tugas yang dinonaktifkan
          </p>
        </div>
      </div>

      {/* Search and filters */}
      <div className="mt-8 rounded-xl border border-[#292B30] bg-[#111214] p-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Search */}
          <div className="relative w-full lg:max-w-md">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6F7072]"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari judul tugas, mapel, atau kelas..."
              className="w-full rounded-lg border border-[#292B30] bg-[#191A1D] py-2.5 pl-10 pr-4 text-sm text-[#F2F0EA] outline-none transition placeholder:text-[#6F7072] focus:border-[#F59E0B]/50"
            />
          </div>

          {/* Status filter */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                "semua",
                "aktif",
                "terlambat",
                "nonaktif",
              ] as FilterStatus[]
            ).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setFilterStatus(status)}
                className={`rounded-lg border px-3 py-2 text-xs font-medium transition ${
                  filterStatus === status
                    ? "border-[#F59E0B]/30 bg-[#F59E0B]/10 text-[#F59E0B]"
                    : "border-[#292B30] bg-[#191A1D] text-[#A4A3A0] hover:bg-[#222327]"
                }`}
              >
                {getStatusLabel(status)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Assignment list heading */}
      <div className="mb-4 mt-8 flex items-center justify-between">
        <div>
          <h2 className="text-base font-medium text-[#F2F0EA]">
            Daftar Tugas
          </h2>

          <p className="mt-1 text-sm text-[#6F7072]">
            {loading
              ? "Memuat data..."
              : `${sortedAssignments.length} tugas ditemukan`}
          </p>
        </div>

        <button
          type="button"
          onClick={fetchAssignments}
          disabled={loading}
          className="flex items-center gap-2 rounded-lg border border-[#292B30] bg-[#111214] px-3 py-2 text-sm text-[#A4A3A0] transition hover:bg-[#1C1D20] disabled:opacity-50"
        >
          <RefreshCw
            size={15}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-5 flex items-center justify-between rounded-xl border border-red-500/20 bg-red-500/5 p-4">
          <div className="flex items-center gap-3">
            <AlertCircle size={18} className="text-red-400" />

            <p className="text-sm text-red-400">{error}</p>
          </div>

          <button
            type="button"
            onClick={fetchAssignments}
            className="text-sm text-[#F2F0EA] hover:text-amber-400"
          >
            Coba lagi
          </button>
        </div>
      )}

      {/* Loading */}
      {loading ? (
        <div className="rounded-xl border border-[#292B30] bg-[#111214] p-10 text-center">
          <RefreshCw
            size={22}
            className="mx-auto animate-spin text-[#F59E0B]"
          />

          <p className="mt-3 text-sm text-[#A4A3A0]">
            Memuat daftar tugas...
          </p>
        </div>
      ) : sortedAssignments.length === 0 ? (
        /* Empty state */
        <div className="rounded-xl border border-[#292B30] bg-[#111214] px-6 py-14 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#292B30]">
            <ClipboardList size={22} className="text-[#6F7072]" />
          </div>

          <h3 className="mt-4 text-base font-medium text-[#F2F0EA]">
            {search || filterStatus !== "semua"
              ? "Tugas tidak ditemukan"
              : "Belum ada tugas"}
          </h3>

          <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#6F7072]">
            {search || filterStatus !== "semua"
              ? "Coba ubah kata pencarian atau filter untuk menemukan tugas."
              : "Tugas yang kamu buat nantinya akan muncul di halaman ini."}
          </p>
        </div>
      ) : (
        /* Assignment cards */
        <div className="space-y-3">
          {sortedAssignments.map((assignment) => {
            const status = getAssignmentStatus(assignment);

            return (
              <div
                key={assignment._id}
                className="rounded-xl border border-[#292B30] bg-[#111214] p-5 transition hover:border-[#3A3B40]"
              >
                {/* Card header */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <h3 className="text-base font-medium text-[#F2F0EA]">
                      {assignment.title}
                    </h3>

                    <p className="mt-1 text-sm text-[#A4A3A0]">
                      {assignment.subjectId?.name || "Mapel tidak diketahui"}
                      {assignment.subjectId?.code
                        ? ` · ${assignment.subjectId.code}`
                        : ""}
                    </p>
                  </div>

                  <span
                    className={`w-fit rounded-full border px-3 py-1 text-xs font-medium ${getStatusStyle(status)}`}
                  >
                    {getStatusLabel(status)}
                  </span>
                </div>

                {/* Description */}
                {assignment.description && (
                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#A4A3A0]">
                    {assignment.description}
                  </p>
                )}

                {/* Details */}
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
                  <div className="flex items-center gap-2 text-xs text-[#A4A3A0]">
                    <Users size={15} className="text-[#6F7072]" />
                    {assignment.classId?.name || "Kelas tidak diketahui"}
                  </div>

                  <div className="flex items-center gap-2 text-xs text-[#A4A3A0]">
                    <CalendarDays size={15} className="text-[#6F7072]" />
                    {formatDeadline(assignment.deadline)}
                  </div>

                  <div className="flex items-center gap-2 text-xs text-[#A4A3A0]">
                    <BookOpen size={15} className="text-[#6F7072]" />
                    {assignment.attachments?.length || 0} lampiran
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-4 flex items-center justify-between border-t border-[#292B30] pt-4">
                  <p className="text-xs text-[#6F7072]">
                    Dibuat{" "}
                    {assignment.createdAt
                      ? new Date(assignment.createdAt).toLocaleDateString(
                          "id-ID",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          }
                        )
                      : "-"}
                  </p>

                  <span className="text-xs text-[#6F7072]">
                    ID: {assignment._id.slice(-6).toUpperCase()}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal Tambah Tugas */}
      {isAddModalOpen && (
        <AddAssignmentModal
          onClose={() => setIsAddModalOpen(false)}
          onSuccess={fetchAssignments}
        />
      )}

    </div>
  );
}
"use client";

import { useEffect, useState } from "react";
import { X, ClipboardList, Loader2 } from "lucide-react";
import { useSession } from "next-auth/react";
import MaterialUploader from "@/components/upload/material-uploader";

interface TeachingAssignment {
  _id: string;
  teacherId: {
    _id: string;
    userId: {
      _id: string;
      name: string;
      email: string;
    };
  };
  subjectId: {
    _id: string;
    name: string;
    code: string;
  };
  classId: {
    _id: string;
    name: string;
    grade: string;
    major: string;
  };
  academicYear: string;
  status: string;
}

interface AssignmentAttachment {
  name: string;
  url: string;
  type: "pdf" | "ppt" | "pptx" | "doc" | "docx" | "zip" | "other";
  size?: string;
}

interface AddAssignmentModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

export default function AddAssignmentModal({
  onClose,
  onSuccess,
}: AddAssignmentModalProps) {
  const { data: session } = useSession();

  const [teachingAssignments, setTeachingAssignments] =
    useState<TeachingAssignment[]>([]);

  const [selectedTeachingAssignment, setSelectedTeachingAssignment] =
    useState("");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [attachments, setAttachments] = useState<AssignmentAttachment[]>([]);

  const [loadingAssignments, setLoadingAssignments] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Fetch kelas dan mapel yang diajar oleh Guru
  useEffect(() => {
    async function fetchTeachingAssignments() {
      try {
        const response = await fetch("/api/teaching-assignments");
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Gagal mengambil data kelas mengajar"
          );
        }

        const userId = session?.user?.id;

        const myTeachingAssignments = result.data.filter(
          (item: TeachingAssignment) =>
            item.teacherId?.userId?._id === userId &&
            item.status === "aktif"
        );

        setTeachingAssignments(myTeachingAssignments);
      } catch (error) {
        console.error("Fetch Teaching Assignments Error:", error);

        setError(
          error instanceof Error
            ? error.message
            : "Gagal mengambil data kelas"
        );
      } finally {
        setLoadingAssignments(false);
      }
    }

    if (session?.user?.id) {
      fetchTeachingAssignments();
    }
  }, [session?.user?.id]);

  // Ambil teaching assignment yang dipilih
  const selectedAssignment = teachingAssignments.find(
    (item) => item._id === selectedTeachingAssignment
  );

  // Upload file
  function handleUploadComplete(
    files: {
      url: string;
      name: string;
      size: number;
      key: string;
    }[]
  ) {
    const newAttachments: AssignmentAttachment[] = files.map((file) => ({
      name: file.name,
      url: file.url,
      type: "pdf",
      size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
    }));

    setAttachments((prev) => [...prev, ...newAttachments]);
  }

  // Submit tugas
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");

    if (!title.trim()) {
      setError("Judul tugas wajib diisi.");
      return;
    }

    if (!selectedAssignment) {
      setError("Pilih kelas dan mata pelajaran terlebih dahulu.");
      return;
    }

    if (!deadline) {
      setError("Deadline wajib ditentukan.");
      return;
    }

    if (new Date(deadline).getTime() <= Date.now()) {
      setError("Deadline harus lebih dari waktu sekarang.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await fetch("/api/assignments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          teacherId: selectedAssignment.teacherId._id,
          subjectId: selectedAssignment.subjectId._id,
          classId: selectedAssignment.classId._id,
          deadline: new Date(deadline).toISOString(),
          attachments,
          status: "aktif",
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Gagal membuat tugas"
        );
      }

      onSuccess();
      onClose();
    } catch (error) {
      console.error("Create Assignment Error:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan saat membuat tugas"
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={() => {
        if (!submitting) onClose();
      }}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#292B30] bg-[#111214] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#292B30] bg-[#111214] px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F59E0B]/10">
              <ClipboardList
                size={20}
                className="text-[#F59E0B]"
              />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-[#F2F0EA]">
                Buat Tugas Baru
              </h2>

              <p className="mt-1 text-xs text-[#6F7072]">
                Tambahkan tugas untuk kelas yang kamu ajar.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="rounded-lg p-2 text-[#A4A3A0] transition hover:bg-[#292B30] hover:text-[#F2F0EA] disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          {/* Judul */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#F2F0EA]">
              Judul Tugas <span className="text-red-400">*</span>
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Landing Page Project"
              maxLength={150}
              className="w-full rounded-lg border border-[#292B30] bg-[#191A1D] px-4 py-3 text-sm text-[#F2F0EA] outline-none transition placeholder:text-[#6F7072] focus:border-[#F59E0B]/50"
            />
          </div>

          {/* Kelas dan Mapel */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#F2F0EA]">
              Kelas & Mata Pelajaran{" "}
              <span className="text-red-400">*</span>
            </label>

            {loadingAssignments ? (
              <div className="flex items-center gap-2 rounded-lg border border-[#292B30] bg-[#191A1D] px-4 py-3 text-sm text-[#A4A3A0]">
                <Loader2 size={16} className="animate-spin" />
                Memuat kelas mengajar...
              </div>
            ) : teachingAssignments.length === 0 ? (
              <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-3 text-sm text-red-400">
                Kamu belum memiliki kelas mengajar yang aktif.
              </div>
            ) : (
              <select
                value={selectedTeachingAssignment}
                onChange={(e) =>
                  setSelectedTeachingAssignment(e.target.value)
                }
                className="w-full rounded-lg border border-[#292B30] bg-[#191A1D] px-4 py-3 text-sm text-[#F2F0EA] outline-none transition focus:border-[#F59E0B]/50"
              >
                <option value="">Pilih kelas dan mapel</option>

                {teachingAssignments.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.classId.name} — {item.subjectId.name}
                  </option>
                ))}
              </select>
            )}

            {selectedAssignment && (
              <div className="mt-2 rounded-lg border border-[#292B30] bg-[#191A1D] p-3">
                <p className="text-xs text-[#A4A3A0]">
                  Kelas
                </p>

                <p className="mt-1 text-sm text-[#F2F0EA]">
                  {selectedAssignment.classId.name}
                </p>

                <p className="mt-2 text-xs text-[#A4A3A0]">
                  Mata Pelajaran
                </p>

                <p className="mt-1 text-sm text-[#F2F0EA]">
                  {selectedAssignment.subjectId.name}
                  {selectedAssignment.subjectId.code
                    ? ` (${selectedAssignment.subjectId.code})`
                    : ""}
                </p>
              </div>
            )}
          </div>

          {/* Deadline */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#F2F0EA]">
              Deadline <span className="text-red-400">*</span>
            </label>

            <input
              type="datetime-local"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              min={new Date().toISOString().slice(0, 16)}
              className="w-full rounded-lg border border-[#292B30] bg-[#191A1D] px-4 py-3 text-sm text-[#F2F0EA] outline-none transition focus:border-[#F59E0B]/50"
            />

            <p className="mt-1 text-xs text-[#6F7072]">
              Tentukan tanggal dan waktu terakhir pengumpulan tugas.
            </p>
          </div>

          {/* Deskripsi */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#F2F0EA]">
              Instruksi Tugas
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tuliskan instruksi, ketentuan, atau penjelasan tugas..."
              rows={5}
              className="w-full resize-y rounded-lg border border-[#292B30] bg-[#191A1D] px-4 py-3 text-sm leading-6 text-[#F2F0EA] outline-none transition placeholder:text-[#6F7072] focus:border-[#F59E0B]/50"
            />
          </div>

          {/* Lampiran */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#F2F0EA]">
              Lampiran Tugas
            </label>

            <p className="mb-3 text-xs text-[#6F7072]">
              Upload file pendukung tugas. Saat ini PDF, maksimal 8 MB per file.
            </p>

            <MaterialUploader
              onUploadComplete={handleUploadComplete}
            />

            {attachments.length > 0 && (
              <div className="mt-3 rounded-lg border border-[#292B30] bg-[#191A1D] p-3">
                <p className="text-sm text-[#F2F0EA]">
                  {attachments.length} file berhasil ditambahkan
                </p>
              </div>
            )}
          </div>

          {/* Error */}
          {error && (
            <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-3">
              <p className="text-sm text-red-400">{error}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col-reverse gap-3 border-t border-[#292B30] pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="rounded-lg border border-[#292B30] px-4 py-2.5 text-sm font-medium text-[#A4A3A0] transition hover:bg-[#1C1D20] hover:text-[#F2F0EA] disabled:opacity-50"
            >
              Batal
            </button>

            <button
              type="submit"
              disabled={submitting || loadingAssignments}
              className="flex items-center justify-center gap-2 rounded-lg bg-[#F59E0B] px-4 py-2.5 text-sm font-medium text-black transition hover:bg-[#FFB11B] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Menyimpan...
                </>
              ) : (
                "Buat Tugas"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
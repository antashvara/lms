"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import EditMaterialModal from "@/components/guru/materi/edit-material-modal";

import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Loader2,
  PlayCircle,
  Pencil,
  Trash2,
} from "lucide-react";

interface Attachment {
  name: string;
  url: string;
  type: string;
  size?: string;
}

interface ResourceLink {
  title?: string;
  url: string;
}


interface Material {
  _id: string;
  title: string;
  description?: string;
  content: string;
  attachments: Attachment[];
  videoUrl?: string;
  resourceLinks?: ResourceLink[];
  teacherId: {
    _id: string;
    userId: {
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
  createdAt: string;
}


export default function DetailMateriGuruPage() {
  const params = useParams();
  const router = useRouter();

  const id = params.id as string;

  const [material, setMaterial] = useState<Material | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  async function handleDeleteMaterial() {
  try {
    setIsDeleting(true);
    setDeleteError("");

    const response = await fetch(`/api/materials/${id}`, {
      method: "DELETE",
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Gagal menghapus materi");
    }

    // Tutup modal
    setIsDeleteModalOpen(false);

    // Kembali ke daftar materi
    router.push("/guru/materi");
    router.refresh();
  } catch (error) {
    console.error("Delete Material Error:", error);

    setDeleteError(
      error instanceof Error
        ? error.message
        : "Terjadi kesalahan saat menghapus materi"
    );
  } finally {
    setIsDeleting(false);
  }
}

  useEffect(() => {
    async function fetchMaterial() {
      try {
        const response = await fetch(`/api/materials/${id}`);
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Gagal mengambil detail materi"
          );
        }

        setMaterial(result.data);
      } catch (error) {
        console.error("Fetch Material Detail Error:", error);

        setError(
          error instanceof Error
            ? error.message
            : "Terjadi kesalahan saat mengambil materi"
        );
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchMaterial();
    }
  }, [id]);

  // Loading
  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex items-center gap-3 text-sm text-[#A4A3A0]">
          <Loader2 size={20} className="animate-spin text-[#F59E0B]" />
          Memuat detail materi...
        </div>
      </div>
    );
  }

  // Error
  if (error || !material) {
    return (
      <div className="p-6 lg:p-8">
        <button
          onClick={() => router.back()}
          className="mb-6 flex items-center gap-2 text-sm text-[#A4A3A0] transition hover:text-[#F2F0EA]"
        >
          <ArrowLeft size={17} />
          Kembali
        </button>

        <div className="rounded-xl border border-[#292B30] bg-[#111214] p-8 text-center">
          <BookOpen
            size={32}
            className="mx-auto mb-4 text-[#6F7072]"
          />

          <h2 className="text-lg font-medium text-[#F2F0EA]">
            Materi tidak ditemukan
          </h2>

          <p className="mt-2 text-sm text-[#A4A3A0]">
            {error || "Materi yang kamu cari tidak tersedia."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Tombol Kembali */}
      <button
        onClick={() => router.push("/guru/materi")}
        className="mb-6 flex items-center gap-2 text-sm text-[#A4A3A0] transition hover:text-[#F2F0EA]"
      >
        <ArrowLeft size={17} />
        Kembali ke Materi
      </button>

      {/* Header Materi */}
      <div className="mb-6 rounded-xl border border-[#292B30] bg-[#111214] p-6 lg:p-8">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1C1D20]">
          <BookOpen size={23} className="text-[#F59E0B]" />
        </div>

        <h1 className="text-2xl font-semibold tracking-tight text-[#F2F0EA] lg:text-3xl">
          {material.title}
        </h1>

        <p className="mt-3 max-w-3xl text-sm leading-6 text-[#A4A3A0]">
          {material.description || "Tidak ada deskripsi materi."}
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          {/* Tombol Edit */}
          <button
            type="button"
            onClick={() => setIsEditModalOpen(true)}
            className="flex items-center gap-2 rounded-lg bg-[#F59E0B] px-4 py-2.5 text-sm font-medium text-black transition hover:bg-[#FFB11B]"
          >
            <Pencil size={16} />
            Edit Materi
          </button>

          {/* Tombol Hapus */}
          <button
            type="button"
            onClick={() => {
              setDeleteError("");
              setIsDeleteModalOpen(true);
            }}
            className="flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm font-medium text-red-400 transition hover:border-red-500/50 hover:bg-red-500/20"
          >
            <Trash2 size={16} />
            Hapus Materi
          </button>
        </div>

        {/* Informasi Materi */}
        <div className="mt-6 flex flex-wrap gap-3">
          <div className="rounded-lg border border-[#292B30] bg-[#1C1D20] px-3 py-2">
            <p className="text-xs text-[#6F7072]">
              Mata Pelajaran
            </p>
            <p className="mt-1 text-sm text-[#F2F0EA]">
              {material.subjectId?.name || "-"}
            </p>
          </div>

          <div className="rounded-lg border border-[#292B30] bg-[#1C1D20] px-3 py-2">
            <p className="text-xs text-[#6F7072]">
              Kelas
            </p>
            <p className="mt-1 text-sm text-[#F2F0EA]">
              {material.classId?.name || "-"}
            </p>
          </div>

          <div className="rounded-lg border border-[#292B30] bg-[#1C1D20] px-3 py-2">
            <p className="text-xs text-[#6F7072]">
              Pengajar
            </p>
            <p className="mt-1 text-sm text-[#F2F0EA]">
              {material.teacherId?.userId?.name || "-"}
            </p>
          </div>

          <div className="rounded-lg border border-[#292B30] bg-[#1C1D20] px-3 py-2">
            <p className="text-xs text-[#6F7072]">
              Tanggal Dibuat
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-[#F2F0EA]">
              <CalendarDays size={14} />
              {new Date(material.createdAt).toLocaleDateString(
                "id-ID",
                {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                }
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Konten Materi */}
      <div className="mb-6 rounded-xl border border-[#292B30] bg-[#111214] p-6 lg:p-8">
        <div className="mb-5 flex items-center gap-3 border-b border-[#292B30] pb-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1C1D20]">
            <FileText size={18} className="text-[#F59E0B]" />
          </div>

          <h2 className="text-lg font-medium text-[#F2F0EA]">
            Isi Materi
          </h2>
        </div>

        <div className="whitespace-pre-wrap break-words text-sm leading-7 text-[#D0CFCA]">
          {material.content}
        </div>
      </div>

      {/* Video */}
      {material.videoUrl && (
        <div className="mb-6 rounded-xl border border-[#292B30] bg-[#111214] p-6">
          <div className="mb-4 flex items-center gap-3">
            <PlayCircle size={20} className="text-[#F59E0B]" />

            <h2 className="text-lg font-medium text-[#F2F0EA]">
              Video Pembelajaran
            </h2>
          </div>

          <a
            href={material.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#1C1D20] px-4 py-3 text-sm text-[#F2F0EA] transition hover:bg-[#292B30]"
          >
            <ExternalLink size={16} />
            Buka Video
          </a>
        </div>
      )}

      {/* Lampiran */}
      {material.attachments && material.attachments.length > 0 && (
        <div className="mb-6 rounded-xl border border-[#292B30] bg-[#111214] p-6">
          <div className="mb-5 flex items-center gap-3 border-b border-[#292B30] pb-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1C1D20]">
              <FileText size={18} className="text-[#F59E0B]" />
            </div>

            <div>
              <h2 className="text-lg font-medium text-[#F2F0EA]">
                Lampiran Materi
              </h2>

              <p className="mt-1 text-xs text-[#6F7072]">
                {material.attachments.length} file terlampir
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {material.attachments.map((file, index) => (
            <div
                key={`${file.url}-${index}`}
                className="overflow-hidden rounded-lg border border-[#292B30] bg-[#1C1D20]"
            >
                {/* Informasi File dan Tombol */}
                <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#292B30]">
                    <FileText
                        size={19}
                        className="text-[#F59E0B]"
                    />
                    </div>

                    <div className="min-w-0">
                    <p className="break-all text-sm font-medium text-[#F2F0EA]">
                        {file.name}
                    </p>

                    <p className="mt-1 text-xs text-[#6F7072]">
                        {file.type.toUpperCase()}
                        {file.size ? ` • ${file.size}` : ""}
                    </p>
                    </div>
                </div>

                <div className="flex shrink-0 flex-wrap gap-2">
                    {/* Preview PDF */}
                    {file.type.toLowerCase() === "pdf" && (
                    <button
                        type="button"
                        onClick={() =>
                        setPreviewUrl(
                            previewUrl === file.url ? null : file.url
                        )
                        }
                        className="flex items-center justify-center gap-2 rounded-lg border border-[#292B30] px-3 py-2 text-xs text-[#F2F0EA] transition hover:bg-[#292B30]"
                    >
                        <Eye size={14} />
                        {previewUrl === file.url
                        ? "Tutup Preview"
                        : "Preview"}
                    </button>
                    )}

                    {/* Buka File */}
                    <a
                    href={file.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-lg border border-[#292B30] px-3 py-2 text-xs text-[#F2F0EA] transition hover:bg-[#292B30]"
                    >
                    <ExternalLink size={14} />
                    Buka
                    </a>

                    {/* Download */}
                    <a
                    href={`/api/materials/download?url=${encodeURIComponent(
                        file.url
                    )}&name=${encodeURIComponent(file.name)}`}
                    className="flex items-center justify-center gap-2 rounded-lg bg-[#F59E0B] px-3 py-2 text-xs font-medium text-black transition hover:bg-[#FFB11B]"
                    >
                    <Download size={14} />
                    Download
                    </a>
                </div>
                </div>

                {/* PDF Preview */}
                {previewUrl === file.url && (
                <div className="border-t border-[#292B30]">
                    <div className="flex items-center justify-between border-b border-[#292B30] px-4 py-3">
                    <p className="text-sm font-medium text-[#F2F0EA]">
                        Preview PDF
                    </p>

                    <button
                        type="button"
                        onClick={() => setPreviewUrl(null)}
                        className="text-xs text-[#A4A3A0] transition hover:text-[#F2F0EA]"
                    >
                        Tutup
                    </button>
                    </div>

                    <iframe
                    src={file.url}
                    title={`Preview ${file.name}`}
                    className="h-[700px] w-full bg-white"
                    />
                </div>
                )}
            </div>
            ))}
          </div>
        </div>
      )}

      {/* Resource Links */}
      {material.resourceLinks && material.resourceLinks.length > 0 && (
        <div className="rounded-xl border border-[#292B30] bg-[#111214] p-6">
          <div className="mb-5 flex items-center gap-3 border-b border-[#292B30] pb-4">
            <ExternalLink
              size={20}
              className="text-[#F59E0B]"
            />

            <h2 className="text-lg font-medium text-[#F2F0EA]">
              Referensi Tambahan
            </h2>
          </div>

          <div className="space-y-2">
            {material.resourceLinks.map((link, index) => (
              <a
                key={`${link.url}-${index}`}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-lg border border-[#292B30] bg-[#1C1D20] p-4 transition hover:border-[#F59E0B]/50"
              >
                <div className="min-w-0">
                  <p className="text-sm text-[#F2F0EA]">
                    {link.title || link.url}
                  </p>

                  <p className="mt-1 break-all text-xs text-[#6F7072]">
                    {link.url}
                  </p>
                </div>

                <ExternalLink
                  size={16}
                  className="shrink-0 text-[#F59E0B]"
                />
              </a>
            ))}
          </div>
        </div>
      )}
      {/* Modal Konfirmasi Hapus */}
      {isDeleteModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => {
            if (!isDeleting) {
              setIsDeleteModalOpen(false);
            }
          }}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-[#292B30] bg-[#111214] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Icon */}
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10">
              <Trash2 size={22} className="text-red-400" />
            </div>

            {/* Judul */}
            <h2 className="text-lg font-semibold text-[#F2F0EA]">
              Hapus Materi?
            </h2>

            {/* Deskripsi */}
            <p className="mt-2 text-sm leading-6 text-[#A4A3A0]">
              Kamu yakin ingin menghapus materi{" "}
              <span className="font-medium text-[#F2F0EA]">
                "{material.title}"
              </span>
              ? Materi ini akan dihapus secara permanen dan tidak dapat
              dikembalikan.
            </p>

            {/* Error */}
            {deleteError && (
              <div className="mt-4 rounded-lg border border-red-500/20 bg-red-500/10 p-3">
                <p className="text-sm text-red-400">
                  {deleteError}
                </p>
              </div>
            )}

            {/* Tombol */}
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setIsDeleteModalOpen(false)}
                disabled={isDeleting}
                className="rounded-lg border border-[#292B30] px-4 py-2.5 text-sm font-medium text-[#A4A3A0] transition hover:bg-[#1C1D20] hover:text-[#F2F0EA] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Batal
              </button>

              <button
                type="button"
                onClick={handleDeleteMaterial}
                disabled={isDeleting}
                className="flex items-center justify-center gap-2 rounded-lg bg-red-500 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isDeleting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Menghapus...
                  </>
                ) : (
                  <>
                    <Trash2 size={16} />
                    Ya, Hapus Materi
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {isEditModalOpen && (
        <EditMaterialModal
          material={material}
          onClose={() => setIsEditModalOpen(false)}
          onSuccess={() => window.location.reload()}
        />
      )}
    </div>
  );
}
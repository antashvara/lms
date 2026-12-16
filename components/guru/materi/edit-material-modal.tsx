
"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useSession } from "next-auth/react";
import { X, BookOpen, Loader2, Plus, Trash2 } from "lucide-react";
import MaterialUploader from "@/components/upload/material-uploader";

interface TeachingAssignment {
  _id: string;
  teacherId: {
    _id: string;
    userId: {
      _id: string;
      name: string;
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

interface UploadedFile {
  url: string;
  name: string;
  size: number;
  key: string;
}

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



interface MaterialData {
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
}



interface EditMaterialModalProps {
  material: MaterialData;
  onClose: () => void;
  onSuccess: () => void;
}

export default function EditMaterialModal({
  material,
  onClose,
  onSuccess,
}: EditMaterialModalProps) {
  const { data: session } = useSession();

  const [assignments, setAssignments] = useState<TeachingAssignment[]>([]);
  const [selectedAssignment, setSelectedAssignment] = useState("");

  const [title, setTitle] = useState(material.title);
  const [description, setDescription] = useState(material.description || "");
  const [content, setContent] = useState(material.content);

  const [attachments, setAttachments] = useState<Attachment[]>(
    material.attachments || []
  );

  const [videoUrl, setVideoUrl] = useState(material.videoUrl || "");

  const [resourceLinks, setResourceLinks] = useState<ResourceLink[]>(
    material.resourceLinks || []
  );

  const [loadingAssignments, setLoadingAssignments] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Mengambil teaching assignment guru yang login
  useEffect(() => {
    async function fetchAssignments() {
      try {
        const response = await fetch("/api/teaching-assignments");
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error("Gagal mengambil data pengampu.");
        }

        const userId = session?.user?.id;

        const myAssignments = result.data.filter(
          (assignment: TeachingAssignment) =>
            assignment.teacherId?.userId?._id === userId &&
            assignment.status === "aktif"
        );

        setAssignments(myAssignments);

        // Mencari assignment yang sesuai dengan materi saat ini
        const currentAssignment = myAssignments.find(
          (assignment: TeachingAssignment) =>
            assignment.teacherId._id === material.teacherId._id &&
            assignment.subjectId._id === material.subjectId._id &&
            assignment.classId._id === material.classId._id
        );

        if (currentAssignment) {
          setSelectedAssignment(currentAssignment._id);
        }
      } catch (error) {
        console.error("Fetch Teaching Assignments Error:", error);
        setError("Gagal mengambil data kelas dan mata pelajaran.");
      } finally {
        setLoadingAssignments(false);
      }
    }

    if (session?.user?.id) {
      fetchAssignments();
    }
  }, [
    session?.user?.id,
    material.teacherId._id,
    material.subjectId._id,
    material.classId._id,
  ]);

  // Mengubah file UploadThing ke format attachment
  function handleUploadComplete(files: UploadedFile[]) {
    const formattedAttachments: Attachment[] = files.map((file) => {
      const extension = file.name.split(".").pop()?.toLowerCase();

      let type: Attachment["type"] = "other";

      if (extension === "pdf") type = "pdf";
      else if (extension === "ppt") type = "ppt";
      else if (extension === "pptx") type = "pptx";
      else if (extension === "doc") type = "doc";
      else if (extension === "docx") type = "docx";
      else if (extension === "zip") type = "zip";

      return {
        name: file.name,
        url: file.url,
        type,
        size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
      };
    });

    // Tambahkan file baru tanpa menghilangkan lampiran sebelumnya
    setAttachments((prev) => [...prev, ...formattedAttachments]);
  }

  // Menghapus attachment dari daftar yang akan disimpan
  function handleRemoveAttachment(index: number) {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  }

  // Resource link
  function handleAddResourceLink() {
    setResourceLinks((prev) => [...prev, { title: "", url: "" }]);
  }

  function handleResourceLinkChange(
    index: number,
    field: "title" | "url",
    value: string
  ) {
    setResourceLinks((prev) =>
      prev.map((link, i) =>
        i === index ? { ...link, [field]: value } : link
      )
    );
  }

  function handleRemoveResourceLink(index: number) {
    setResourceLinks((prev) => prev.filter((_, i) => i !== index));
  }

  // Submit perubahan materi
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!selectedAssignment) {
      setError("Pilih kelas dan mata pelajaran terlebih dahulu.");
      return;
    }

    if (!title.trim() || !content.trim()) {
      setError("Judul dan isi materi wajib diisi.");
      return;
    }

    const assignment = assignments.find(
      (item) => item._id === selectedAssignment
    );

    if (!assignment) {
      setError("Teaching assignment tidak ditemukan.");
      return;
    }

    // Validasi resource links
    const validResourceLinks = resourceLinks.filter(
      (link) => link.title?.trim() || link.url.trim()
    );

    const invalidResourceLink = validResourceLinks.some(
    (link) => !link.title?.trim() || !link.url.trim()
    );

    if (invalidResourceLink) {
      setError("Setiap referensi harus memiliki judul dan URL.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await fetch(`/api/materials/${material._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          content: content.trim(),

          teacherId: assignment.teacherId._id,
          subjectId: assignment.subjectId._id,
          classId: assignment.classId._id,

          attachments,
          videoUrl: videoUrl.trim(),
          resourceLinks: validResourceLinks.map((link) => ({
            title: link.title?.trim() || "",
            url: link.url.trim(),
            })),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Gagal memperbarui materi.");
      }

      onSuccess();
      onClose();
    } catch (error) {
      console.error("Update Material Error:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan saat memperbarui materi."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#292B30] bg-[#111214] shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#292B30] bg-[#111214] px-6 py-5">
          <div>
            <div className="flex items-center gap-2">
              <BookOpen size={18} className="text-[#F59E0B]" />

              <h2 className="text-lg font-semibold text-[#F2F0EA]">
                Edit Materi
              </h2>
            </div>

            <p className="mt-1 text-sm text-[#A4A3A0]">
              Perbarui informasi dan konten materi pembelajaran.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="rounded-lg p-2 text-[#A4A3A0] transition hover:bg-[#1C1D20] hover:text-white disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          {/* Teaching Assignment */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#F2F0EA]">
              Kelas & Mata Pelajaran
            </label>

            {loadingAssignments ? (
              <div className="flex items-center gap-2 rounded-lg border border-[#292B30] bg-[#18191C] px-4 py-3 text-sm text-[#A4A3A0]">
                <Loader2 size={16} className="animate-spin" />
                Memuat data pengampu...
              </div>
            ) : assignments.length === 0 ? (
              <div className="rounded-lg border border-[#292B30] bg-[#18191C] p-4 text-sm text-[#A4A3A0]">
                Kamu belum memiliki teaching assignment aktif.
              </div>
            ) : (
              <select
                value={selectedAssignment}
                onChange={(e) => setSelectedAssignment(e.target.value)}
                required
                className="w-full rounded-lg border border-[#292B30] bg-[#18191C] px-4 py-3 text-sm text-[#F2F0EA] outline-none focus:border-[#F59E0B]"
              >
                <option value="">Pilih kelas dan mata pelajaran</option>

                {assignments.map((assignment) => (
                  <option key={assignment._id} value={assignment._id}>
                    {assignment.subjectId.name} — {assignment.classId.name}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Title */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#F2F0EA]">
              Judul Materi
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Pengenalan HTML dan CSS"
              required
              className="w-full rounded-lg border border-[#292B30] bg-[#18191C] px-4 py-3 text-sm text-[#F2F0EA] outline-none transition focus:border-[#F59E0B] placeholder:text-[#6F7072]"
            />
          </div>

          {/* Description */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#F2F0EA]">
              Deskripsi
              <span className="ml-2 text-xs font-normal text-[#6F7072]">
                (Opsional)
              </span>
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Deskripsi singkat mengenai materi..."
              rows={3}
              className="w-full resize-none rounded-lg border border-[#292B30] bg-[#18191C] px-4 py-3 text-sm text-[#F2F0EA] outline-none transition focus:border-[#F59E0B] placeholder:text-[#6F7072]"
            />
          </div>

          {/* Content */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#F2F0EA]">
              Isi Materi
            </label>

            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Tuliskan isi materi pembelajaran..."
              rows={5}
              required
              className="w-full resize-y rounded-lg border border-[#292B30] bg-[#18191C] px-4 py-3 text-sm leading-6 text-[#F2F0EA] outline-none transition focus:border-[#F59E0B] placeholder:text-[#6F7072]"
            />
          </div>

          {/* Video */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#F2F0EA]">
              URL Video Pembelajaran
              <span className="ml-2 text-xs font-normal text-[#6F7072]">
                (Opsional)
              </span>
            </label>

            <input
              type="url"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="https://youtube.com/..."
              className="w-full rounded-lg border border-[#292B30] bg-[#18191C] px-4 py-3 text-sm text-[#F2F0EA] outline-none transition focus:border-[#F59E0B] placeholder:text-[#6F7072]"
            />
          </div>

          {/* Resource Links */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="block text-sm font-medium text-[#F2F0EA]">
                Referensi Tambahan
              </label>

              <button
                type="button"
                onClick={handleAddResourceLink}
                className="flex items-center gap-1.5 text-xs text-[#F59E0B] transition hover:text-[#FFB11B]"
              >
                <Plus size={14} />
                Tambah Referensi
              </button>
            </div>

            {resourceLinks.map((link, index) => (
              <div
                key={index}
                className="mb-3 space-y-2 rounded-lg border border-[#292B30] bg-[#18191C] p-3"
              >
                <input
                  type="text"
                  value={link.title || ""}
                  onChange={(e) =>
                    handleResourceLinkChange(index, "title", e.target.value)
                  }
                  placeholder="Judul referensi"
                  className="w-full rounded-lg border border-[#292B30] bg-[#111214] px-3 py-2 text-sm text-[#F2F0EA] outline-none focus:border-[#F59E0B]"
                />

                <input
                  type="url"
                  value={link.url}
                  onChange={(e) =>
                    handleResourceLinkChange(index, "url", e.target.value)
                  }
                  placeholder="https://..."
                  className="w-full rounded-lg border border-[#292B30] bg-[#111214] px-3 py-2 text-sm text-[#F2F0EA] outline-none focus:border-[#F59E0B]"
                />

                <button
                  type="button"
                  onClick={() => handleRemoveResourceLink(index)}
                  className="flex items-center gap-1.5 text-xs text-red-400 transition hover:text-red-300"
                >
                  <Trash2 size={14} />
                  Hapus Referensi
                </button>
              </div>
            ))}
          </div>

          {/* Attachments */}
          <div>
            <label className="mb-2 block text-sm font-medium text-[#F2F0EA]">
              File Materi
            </label>

            <MaterialUploader
              existingFiles={attachments.map((file) => ({
                name: file.name,
                url: file.url,
                size: file.size || "-",
              }))}
              onRemoveExisting={handleRemoveAttachment}
              onUploadComplete={handleUploadComplete}
            />

            <p className="mt-2 text-xs text-[#6F7072]">
              File PDF maksimal 8 MB, maksimal 5 file.
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </div>
          )}

          {/* Buttons */}
          <div className="flex justify-end gap-3 border-t border-[#292B30] pt-5">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="rounded-lg border border-[#292B30] px-4 py-2.5 text-sm font-medium text-[#A4A3A0] transition hover:bg-[#1C1D20] hover:text-white disabled:opacity-50"
            >
              Batal
            </button>

            <button
              type="submit"
              disabled={submitting || loadingAssignments || assignments.length === 0}
              className="flex items-center gap-2 rounded-lg bg-[#F59E0B] px-4 py-2.5 text-sm font-medium text-black transition hover:bg-[#FFB11B] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting && <Loader2 size={16} className="animate-spin" />}

              {submitting ? "Menyimpan..." : "Simpan Perubahan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}


"use client";

import { UploadDropzone } from "@/utils/uploadthing";
import { useState } from "react";
import { X, FileText } from "lucide-react";

type UploadedFile = {
  url: string;
  name: string;
  size: number;
  key: string;
};

type ExistingFile = {
  name: string;
  url: string;
  size: string;
};

type MaterialUploaderProps = {
  onUploadComplete: (files: UploadedFile[]) => void;
  existingFiles?: ExistingFile[];
  onRemoveExisting?: (index: number) => void;
};

export default function MaterialUploader({
  onUploadComplete,
  existingFiles = [],
  onRemoveExisting,
}: MaterialUploaderProps) {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);

  return (
    <div className="space-y-4">
      {/* File lama */}
      {existingFiles.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-medium text-[#F2F0EA]">
            Lampiran saat ini
          </p>

          {existingFiles.map((file, index) => (
            <div
              key={`${file.url}-${index}`}
              className="flex items-center justify-between gap-3 rounded-lg border border-[#292B30] bg-[#18191C] p-3"
            >
              <div className="flex min-w-0 items-center gap-3">
                <FileText size={18} className="shrink-0 text-[#F59E0B]" />

                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-[#F2F0EA]">
                    {file.name}
                  </p>

                  <p className="text-xs text-[#A4A3A0]">
                    {file.size}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={file.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#F59E0B] hover:underline"
                >
                  Lihat
                </a>

                {onRemoveExisting && (
                  <button
                    type="button"
                    onClick={() => onRemoveExisting(index)}
                    className="rounded-md p-1.5 text-[#A4A3A0] transition hover:bg-red-500/10 hover:text-red-400"
                    title="Hapus lampiran"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload file baru */}
      <UploadDropzone
        endpoint="materialUploader"
        onClientUploadComplete={(res) => {
          if (!res) return;

          const files: UploadedFile[] = res.map((file) => ({
            url: file.ufsUrl,
            name: file.name,
            size: file.size,
            key: file.key,
          }));

          setUploadedFiles((prev) => [...prev, ...files]);

          onUploadComplete(files);
        }}
        onUploadError={(error) => {
          console.error("Upload error:", error);
          alert(`Upload gagal: ${error.message}`);
        }}
        appearance={{
          container:
            "border border-dashed border-[#292B30] rounded-xl bg-[#18191C] hover:bg-[#1C1D20] transition",
          label: "text-[#F2F0EA]",
          allowedContent: "text-[#A4A3A0]",
          button:
            "bg-[#F59E0B] hover:bg-[#FFB11B] text-black rounded-lg",
        }}
      />

      {/* File baru yang berhasil di-upload */}
      {uploadedFiles.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-medium text-[#F2F0EA]">
            File baru berhasil di-upload
          </p>

          {uploadedFiles.map((file) => (
            <div
              key={file.key}
              className="flex items-center justify-between gap-3 rounded-lg border border-[#292B30] bg-[#18191C] p-3"
            >
              <div className="flex min-w-0 items-center gap-3">
                <FileText size={18} className="shrink-0 text-[#F59E0B]" />

                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-[#F2F0EA]">
                    {file.name}
                  </p>

                  <p className="text-xs text-[#A4A3A0]">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>

              <a
                href={file.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 text-xs text-[#F59E0B] hover:underline"
              >
                Lihat file
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

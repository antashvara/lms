import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";

import Material from "@/models/Material";
import Teacher from "@/models/Teacher";
import User from "@/models/User";
import Subject from "@/models/Subject";
import Class from "@/models/Class";

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const { id } = await context.params;

    const material = await Material.findById(id)
      .populate({
        path: "teacherId",
        model: Teacher,
        populate: {
          path: "userId",
          model: User,
          select: "name email",
        },
      })
      .populate({
        path: "subjectId",
        model: Subject,
      })
      .populate({
        path: "classId",
        model: Class,
      });

    if (!material) {
      return NextResponse.json(
        {
          success: false,
          message: "Materi tidak ditemukan",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: material,
    });
  } catch (error) {
    console.error("GET /api/materials/[id] error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Gagal mengambil detail materi",
      },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const { id } = await context.params;
    const body = await req.json();

    const {
      title,
      description,
      content,
      teacherId,
      subjectId,
      classId,
      attachments,
      videoUrl,
      resourceLinks,
    } = body;

    // Validasi field wajib
    if (!title || !content || !teacherId || !subjectId || !classId) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Judul, isi materi, guru, mata pelajaran, dan kelas wajib diisi",
        },
        { status: 400 }
      );
    }

    // Validasi attachments
    if (
      attachments !== undefined &&
      !Array.isArray(attachments)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Attachments harus berupa array",
        },
        { status: 400 }
      );
    }

    // Validasi resourceLinks
    if (
      resourceLinks !== undefined &&
      !Array.isArray(resourceLinks)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Resource links harus berupa array",
        },
        { status: 400 }
      );
    }

    // Cari materi
    const existingMaterial = await Material.findById(id);

    if (!existingMaterial) {
      return NextResponse.json(
        {
          success: false,
          message: "Materi tidak ditemukan",
        },
        { status: 404 }
      );
    }

    // Update materi
    const updatedMaterial = await Material.findByIdAndUpdate(
      id,
      {
        title,
        description: description || "",
        content,
        teacherId,
        subjectId,
        classId,
        attachments: attachments ?? existingMaterial.attachments,
        videoUrl: videoUrl ?? "",
        resourceLinks: resourceLinks ?? existingMaterial.resourceLinks,
      },
      {
        new: true,
        runValidators: true,
      }
    )
      .populate({
        path: "teacherId",
        model: Teacher,
        populate: {
          path: "userId",
          model: User,
          select: "name email",
        },
      })
      .populate({
        path: "subjectId",
        model: Subject,
      })
      .populate({
        path: "classId",
        model: Class,
      });

    return NextResponse.json({
      success: true,
      message: "Materi berhasil diperbarui",
      data: updatedMaterial,
    });
  } catch (error) {
    console.error("PUT /api/materials/[id] error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Gagal memperbarui materi",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const { id } = await context.params;

    // Cari materi terlebih dahulu
    const existingMaterial = await Material.findById(id);

    if (!existingMaterial) {
      return NextResponse.json(
        {
          success: false,
          message: "Materi tidak ditemukan",
        },
        { status: 404 }
      );
    }

    // Hapus materi dari database
    await Material.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: "Materi berhasil dihapus",
    });
  } catch (error) {
    console.error("DELETE /api/materials/[id] error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Gagal menghapus materi",
      },
      { status: 500 }
    );
  }
}
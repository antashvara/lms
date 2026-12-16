import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const fileUrl = searchParams.get("url");
    const fileName = searchParams.get("name") || "file";

    if (!fileUrl) {
      return NextResponse.json(
        {
          success: false,
          message: "URL file tidak ditemukan",
        },
        { status: 400 }
      );
    }

    // Validasi URL agar hanya menerima file dari UploadThing
    const parsedUrl = new URL(fileUrl);

    const allowedHost =
      parsedUrl.hostname === "utfs.io" ||
      parsedUrl.hostname.endsWith(".ufs.sh");

    if (
      parsedUrl.protocol !== "https:" ||
      !allowedHost
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "URL file tidak valid",
        },
        { status: 400 }
      );
    }

    // Ambil file dari cloud storage
    const fileResponse = await fetch(fileUrl);

    if (!fileResponse.ok) {
      return NextResponse.json(
        {
          success: false,
          message: "Gagal mengambil file dari storage",
        },
        { status: 502 }
      );
    }

    const fileBuffer = await fileResponse.arrayBuffer();

    // Bersihkan nama file untuk header
    const safeFileName = fileName.replace(/[^\w.\- ]/g, "_");

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type":
          fileResponse.headers.get("content-type") ||
          "application/octet-stream",

        "Content-Disposition": `attachment; filename="${safeFileName}"`,

        "Content-Length": fileBuffer.byteLength.toString(),
      },
    });
  } catch (error) {
    console.error("Download Material Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat mengunduh file",
      },
      { status: 500 }
    );
  }
}
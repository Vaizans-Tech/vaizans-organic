import { requireAdmin } from "@/lib/auth";
import { NextResponse } from "next/server";

const IMGBB_API_KEY = process.env.IMGBB_API_KEY;
const IMGBB_UPLOAD_URL = "https://api.imgbb.com/1/upload";

export async function POST(request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const formData = await request.formData();
    const file = formData.get("image");

    if (!file) {
      return NextResponse.json(
        { error: "No image file provided" },
        { status: 400 }
      );
    }

    // Convert file to base64
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64Image = buffer.toString("base64");

    // Create URLSearchParams for ImgBB API (they accept form-urlencoded)
    const params = new URLSearchParams();
    params.append("key", IMGBB_API_KEY);
    params.append("image", base64Image);

    // Upload to ImgBB
    const response = await fetch(IMGBB_UPLOAD_URL, {
      method: "POST",
      body: params,
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("ImgBB API Error:", errorData);
      return NextResponse.json(
        { error: "Failed to upload image to ImgBB", details: errorData },
        { status: response.status }
      );
    }

    const data = await response.json();

    if (data.success && data.data) {
      return NextResponse.json({
        success: true,
        url: data.data.url,
        deleteUrl: data.data.delete_url,
        thumb: data.data.thumb?.url || data.data.url,
        medium: data.data.medium?.url || data.data.url,
      });
    } else {
      return NextResponse.json(
        { error: "ImgBB upload failed", details: data },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Error uploading image:", error);
    return NextResponse.json(
      { error: "Failed to upload image", details: error.message },
      { status: 500 }
    );
  }
}


import connectToDatabase from "@/app/lib/db";
import Gallery from "@/app/models/Gallery";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    await connectToDatabase();

    const { title, imageUrl } = await request.json();

    if (!title || !imageUrl) {
      return NextResponse.json(
        { message: "title and imageUrl are required" },
        { status: 400 }
      );
    }

    // Optional safety check
    if (!/^https?:\/\//i.test(imageUrl)) {
      return NextResponse.json(
        { message: "Invalid image URL" },
        { status: 400 }
      );
    }

    const gallery = await Gallery.create({
      title,
      imageUrl,
    });

    return NextResponse.json(gallery, { status: 201 });
  } catch (error) {
    console.error("POST error:", error);
    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await connectToDatabase();

    const gallery = await Gallery.find().sort({ createdAt: -1 });
    console.log(gallery)

    return NextResponse.json(gallery, { status: 200 });
  } catch (error) {
    console.error("GET error:", error);
    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}

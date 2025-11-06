import { dbConnect, collectionNameObj } from "@/lib/dbConnect";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const q = searchParams.get("q");

    const collection = await dbConnect(
      collectionNameObj.SCIENCE_POST_COLLECTION
    );

    let query = {};
    if (q) {
      query = {
        $or: [
          { title: { $regex: q, $options: "i" } },
          { content: { $regex: q, $options: "i" } },
        ],
      };
    }

    const posts = await collection
      .find(query)
      .sort({ createdAt: -1 })
      .toArray();
    return NextResponse.json(posts);
  } catch (error) {
    console.error("Failed to fetch science posts:", error);
    return NextResponse.json(
      { error: "Failed to fetch posts" },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { title, content, image, author } = body;

    if (!title || !content) {
      return NextResponse.json(
        { error: "Title and content are required." },
        { status: 400 }
      );
    }

    const collection = await dbConnect(
      collectionNameObj.SCIENCE_POST_COLLECTION
    );

    const result = await collection.insertOne({
      title,
      content,
      image,
      author,
      createdAt: new Date(),
    });

    return NextResponse.json(
      { message: "Post added!", postId: result.insertedId },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

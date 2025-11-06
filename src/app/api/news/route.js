import { dbConnect, collectionNameObj } from "@/lib/dbConnect";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

export async function GET() {
  const newsCollection = await dbConnect(collectionNameObj.NEWS_COLLECTION);
  const news = await newsCollection.find({}).sort({ createdAt: -1 }).toArray();
  revalidatePath("/");
  return NextResponse.json(news, {
    status: 200,
  });
}

export async function POST(req) {
  try {
    const body = await req.json();
    const {
      title,
      shortDesc,
      content,
      author,
      tags,
      category,
      featured,
      date,
      image,
    } = body;

    if (!title || !shortDesc || !content || !author || !category || !image) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        {
          status: 400,
        }
      );
    }

    const newsCollection = await dbConnect(collectionNameObj.NEWS_COLLECTION);

    await newsCollection.insertOne({
      title,
      shortDesc,
      content,
      author,
      tags: Array.isArray(tags) ? tags : [],
      category,
      featured: !!featured,
      date: new Date(date),
      image,
      createdAt: new Date(),
    });

    revalidatePath("/");

    return new Response(JSON.stringify({ success: true }), {
      status: 201,
    });
  } catch (error) {
    console.error("Error adding news:", error);
    return new Response(
      JSON.stringify({ error: "Server error", message: error.message }),
      { status: 500 }
    );
  }
}

import { dbConnect, collectionNameObj } from "@/lib/dbConnect";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const newsCollection = await dbConnect(collectionNameObj.NEWS_COLLECTION);
    const featuredNews = await newsCollection
      .find({ featured: true })
      .sort({ createdAt: -1 })
      .limit(5)
      .toArray();

    return NextResponse.json(featuredNews, { status: 200 });
  } catch (error) {
    console.error("Error fetching featured news:", error);
    return NextResponse.json(
      { error: "Failed to load featured news" },
      { status: 500 }
    );
  }
}

// app/api/save-news/route.js

import { dbConnect, collectionNameObj } from "@/lib/dbConnect";
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";

export async function POST(req) {
  try {
    const { userId, newsId } = await req.json();

    if (!userId || !newsId) {
      return NextResponse.json({ message: "Missing data" }, { status: 400 });
    }

    const savedNewsCollection = await dbConnect(
      collectionNameObj.SAVED_NEWS_COLLECTION
    );

    // Check if already saved
    const exists = await savedNewsCollection.findOne({
      userId: new ObjectId(userId),
      newsId: new ObjectId(newsId),
    });

    if (exists) {
      return NextResponse.json({ message: "Already saved" }, { status: 200 });
    }

    await savedNewsCollection.insertOne({
      userId: new ObjectId(userId),
      newsId: new ObjectId(newsId),
      savedAt: new Date(),
    });

    return NextResponse.json({ message: "News saved" }, { status: 200 });
  } catch (error) {
    console.error("Save news error:", error);
    return NextResponse.json({ message: "Internal error" }, { status: 500 });
  }
}

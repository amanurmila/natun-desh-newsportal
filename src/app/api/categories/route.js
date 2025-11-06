import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/dbConnect";
import { collectionNameObj } from "@/lib/dbConnect";

export async function GET() {
  try {
    const newsCollection = await dbConnect(collectionNameObj.NEWS_COLLECTION);

    const categories = await newsCollection.distinct("category");

    return NextResponse.json({ categories }, { status: 200 });
  } catch (error) {
    console.error("❌ Failed to fetch categories:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

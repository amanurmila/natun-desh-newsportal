// app/api/search/route.js
import { dbConnect, collectionNameObj } from "@/lib/dbConnect";
import { NextResponse } from "next/server";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q");

  if (!q) return NextResponse.json([], { status: 200 });

  try {
    const collection = await dbConnect(collectionNameObj.NEWS_COLLECTION);

    const results = await collection
      .find({ title: { $regex: q, $options: "i" } })
      .project({ title: 1, slug: 1 }) // Include 'slug' or '_id' for routing
      .limit(8)
      .toArray();

    return NextResponse.json(results, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Search failed" }, { status: 500 });
  }
}

import { collectionNameObj, dbConnect } from "@/lib/dbConnect";
import { NextResponse } from "next/server";

export const GET = async () => {
  try {
    const usersCollection = await dbConnect(collectionNameObj.USERS_COLLECTION);
    const result = await usersCollection.find({}).toArray();
    return NextResponse.json(result);
  } catch (err) {
    console.error("Error fetching news", err);
    return NextResponse.json(
      { error: "Failed to fetch news" },
      { status: 500 }
    );
  }
};

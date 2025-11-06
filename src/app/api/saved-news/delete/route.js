import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { dbConnect, collectionNameObj } from "@/lib/dbConnect";
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";

export async function POST(req) {
  try {
    // Get session
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Parse request body safely
    let body;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }

    const { newsId } = body;

    if (!newsId) {
      return NextResponse.json({ error: "Missing news ID" }, { status: 400 });
    }

    // Connect to users collection & find user by email
    const usersCollection = await dbConnect(collectionNameObj.USERS_COLLECTION);
    const user = await usersCollection.findOne({ email: session.user.email });

    if (!user?._id) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Connect to savedNews collection
    const savedNewsCollection = await dbConnect(
      collectionNameObj.SAVED_NEWS_COLLECTION
    );

    // Delete one matching saved news by userId and newsId
    const result = await savedNewsCollection.deleteOne({
      userId: typeof user._id === "string" ? new ObjectId(user._id) : user._id,
      newsId: typeof newsId === "string" ? new ObjectId(newsId) : newsId,
    });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: "Saved news not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "News removed successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Delete saved news error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { dbConnect, collectionNameObj } from "@/lib/dbConnect";
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";

export async function GET(req) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const usersCollection = await dbConnect(collectionNameObj.USERS_COLLECTION);
  const user = await usersCollection.findOne({ email: session.user.email });
  if (!user?._id) {
    return NextResponse.json({ message: "User not found" }, { status: 404 });
  }

  const userId = user._id;

  try {
    const savedNewsCollection = await dbConnect(
      collectionNameObj.SAVED_NEWS_COLLECTION
    );
    const newsCollection = await dbConnect(collectionNameObj.NEWS_COLLECTION);

    const savedItems = await savedNewsCollection
      .find({ userId: userId })
      .toArray();
    const newsIds = savedItems.map((item) => new ObjectId(item.newsId));

    const savedNews = await newsCollection
      .find({ _id: { $in: newsIds } })
      .toArray();

    return NextResponse.json(savedNews);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch saved news" },
      { status: 500 }
    );
  }
}

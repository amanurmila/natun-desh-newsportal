import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { dbConnect, collectionNameObj } from "@/lib/dbConnect";

// ❤️ Toggle love
export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return Response.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  const { commentId } = await req.json();
  const userId = session.user.email; // can use email or user._id if stored in DB

  const collection = await dbConnect(
    collectionNameObj.COMMENT_REACT_COLLECTION
  );

  // Check if already loved
  const existing = await collection.findOne({ commentId, userId });

  if (existing) {
    // Remove love (toggle off)
    await collection.deleteOne({ _id: existing._id });
    return Response.json({ success: true, loved: false });
  } else {
    // Add love
    await collection.insertOne({
      commentId,
      userId,
      type: "love",
      createdAt: new Date(),
    });
    return Response.json({ success: true, loved: true });
  }
}

// 🔢 Get love count for a comment
export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const commentId = searchParams.get("commentId");

  const collection = await dbConnect(
    collectionNameObj.COMMENT_REACT_COLLECTION
  );
  const count = await collection.countDocuments({ commentId });

  return Response.json({ success: true, count });
}

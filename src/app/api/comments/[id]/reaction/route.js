import { dbConnect, collectionNameObj } from "@/lib/dbConnect";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { ObjectId } from "mongodb";

export async function PATCH(req, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const commentId = params.id;
  const { type } = await req.json(); // "like" or "dislike"
  const userId = session.user._id;

  const commentsCollection = await dbConnect("comments");
  const comment = await commentsCollection.findOne({ _id: new ObjectId(commentId) });
  if (!comment) return Response.json({ error: "Not found" }, { status: 404 });

  const reactions = comment.reactions || [];

  const existing = reactions.find(r => r.userId === userId);

  let updatedReactions;
  if (existing) {
    // Withdraw or switch
    if (existing.type === type) {
      updatedReactions = reactions.filter(r => r.userId !== userId);
    } else {
      updatedReactions = reactions.map(r => r.userId === userId ? { userId, type } : r);
    }
  } else {
    updatedReactions = [...reactions, { userId, type }];
  }

  await commentsCollection.updateOne(
    { _id: new ObjectId(commentId) },
    { $set: { reactions: updatedReactions } }
  );

  return Response.json({ success: true });
}

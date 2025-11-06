import { dbConnect, collectionNameObj } from "@/lib/dbConnect";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";

export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session) return new Response("Unauthorized", { status: 401 });

  const { newsId, content } = await req.json();

  const commentsCollection = await dbConnect(
    collectionNameObj.COMMENTS_COLLECTION
  );
  const result = await commentsCollection.insertOne({
    newsId,
    userId: session.user.id,
    userName: session.user.name,
    content,
    createdAt: new Date().toISOString(),
    likes: [],
    dislikes: [],
  });

  return Response.json({ success: true, commentId: result.insertedId });
}

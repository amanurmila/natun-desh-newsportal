import { collectionNameObj, dbConnect } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";

export async function PATCH(req, { params }) {
  const body = await req.json();
  const usersCollection = await dbConnect(collectionNameObj.USERS_COLLECTION);

  await usersCollection.updateOne(
    { _id: new ObjectId(params.id) },
    { $set: { blocked: body.blocked } }
  );

  return new Response(JSON.stringify({ success: true }));
}

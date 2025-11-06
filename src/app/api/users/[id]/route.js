import { dbConnect, collectionNameObj } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";

export async function DELETE(request, { params }) {
  try {
    const usersCollection = await dbConnect(collectionNameObj.USERS_COLLECTION);
    const result = await usersCollection.deleteOne({
      _id: new ObjectId(params.id),
    });

    if (result.deletedCount === 1) {
      return new Response(JSON.stringify({ success: true }), { status: 200 });
    }

    return new Response(JSON.stringify({ error: "User not found" }), {
      status: 404,
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Failed to delete user" }), {
      status: 500,
    });
  }
}


// app/api/science/[id]/route.js  (or route.ts)
import { dbConnect, collectionNameObj } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";

function isValidObjectId(id) {
  return typeof id === "string" && /^[a-fA-F0-9]{24}$/.test(id);
}

export async function PATCH(request, { params }) {
  try {
    console.log("PATCH /api/science/:id called", { params });

    const id = params?.id;
    if (!isValidObjectId(id)) {
      console.error("Invalid id:", id);
      return new Response(
        JSON.stringify({ success: false, message: "Invalid id" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const body = await request.json().catch((err) => {
      console.error("Failed to parse JSON body:", err);
      return null;
    });

    if (!body) {
      return new Response(
        JSON.stringify({ success: false, message: "Invalid JSON body" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    console.log("Request body:", body);

    const collection = await dbConnect(
      collectionNameObj.SCIENCE_POST_COLLECTION
    );

    const fieldsToUpdate = {
      ...(body.title !== undefined &&
        body.title !== "" && { title: body.title }),
      ...(body.content !== undefined &&
        body.content !== "" && { content: body.content }),
      ...(body.image !== undefined &&
        body.image !== "" && { image: body.image }),
      ...(body.category !== undefined &&
        body.category !== "" && { category: body.category }),
      updatedAt: new Date(),
    };

    if (Object.keys(fieldsToUpdate).length === 0) {
      return new Response(
        JSON.stringify({ success: false, message: "No fields to update" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const result = await collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: fieldsToUpdate }
    );

    console.log("Mongo update result:", result);

    return new Response(
      JSON.stringify({ success: result.modifiedCount === 1, result }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (err) {
    console.error("PATCH /api/science error:", err);
    return new Response(
      JSON.stringify({
        success: false,
        message: "Server error",
        error: String(err),
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

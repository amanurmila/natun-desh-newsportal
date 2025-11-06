import { dbConnect, collectionNameObj } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";

export async function GET(req, { params }) {
  try {
    const { id } = await params;
    const newsCollection = await dbConnect(collectionNameObj.NEWS_COLLECTION);
    const news = await newsCollection.findOne({ _id: new ObjectId(id) });

    if (!news) {
      return new Response(JSON.stringify({ error: "News not found" }), {
        status: 404,
      });
    }

    return new Response(JSON.stringify(news), {
      status: 200,
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to fetch news" }), {
      status: 500,
    });
  }
}

export async function DELETE(request, { params }) {
  try {
    const newsCollection = await dbConnect(collectionNameObj.NEWS_COLLECTION);
    const result = await newsCollection.deleteOne({
      _id: new ObjectId(params.id),
    });
    if (result.deletedCount === 1) {
      return new Response(JSON.stringify({ success: true }), { status: 200 });
    }
    return new Response(JSON.stringify({ error: "News not found" }), {
      status: 404,
    });
  } catch (err) {
    console.error("Failed to delete news", err);
    return new Response(JSON.stringify({ error: "Failed to delete news" }), {
      status: 500,
    });
  }
}

export async function PATCH(req, { params }) {
  try {
    const id = await params.id;

    if (!ObjectId.isValid(id)) {
      return new Response(
        JSON.stringify({ success: false, error: "Invalid news id" }),
        { status: 400 }
      );
    }

    const data = await req.json();
    delete data._id; // <<-- important fix here

    const newsCollection = await dbConnect(collectionNameObj.NEWS_COLLECTION);
    const result = await newsCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: data }
    );

    if (result.modifiedCount === 1) {
      return new Response(
        JSON.stringify({ success: true, updatedCount: result.modifiedCount }),
        { status: 200 }
      );
    } else {
      return new Response(
        JSON.stringify({ success: false, error: "No document updated" }),
        { status: 404 }
      );
    }
  } catch (err) {
    console.error("Failed to update news:", err);
    return new Response(
      JSON.stringify({
        success: false,
        error: "Update failed",
        details: err.message,
      }),
      { status: 500 }
    );
  }
}

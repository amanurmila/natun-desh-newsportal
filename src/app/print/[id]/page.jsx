// app/print/[id]/page.jsx
import { dbConnect, collectionNameObj } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";
import PrintPreviewClient from "./PrintPreviewClient";

export const dynamic = "force-dynamic";

export default async function PrintPreviewPage({ params }) {
  const db = await dbConnect(collectionNameObj.NEWS_COLLECTION);
  const news = await db.findOne({
    _id: new ObjectId(params.id),
  });

  if (!news) {
    return <div className="text-center p-10 text-red-500">News not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <PrintPreviewClient news={JSON.parse(JSON.stringify(news))} />
    </div>
  );
}

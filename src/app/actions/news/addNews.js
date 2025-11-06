// app/actions/news/addNews.js (or .ts if using TypeScript)

"use server";

import { dbConnect, collectionNameObj } from "@/lib/dbConnect";
import { revalidatePath } from "next/cache";

export async function addNews(newsData) {
  try {
    const newsCollection = await dbConnect(collectionNameObj.NEWS_COLLECTION);
    await newsCollection.insertOne({
      ...newsData,
      createdAt: new Date(),
    });

    // Revalidate the homepage to show new news
    revalidatePath("/");

    return { success: true };
  } catch (err) {
    console.error("Error adding news:", err);
    return { success: false, message: "Error adding news" };
  }
}

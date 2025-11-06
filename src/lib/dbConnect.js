import { MongoClient } from "mongodb";

const uri = process.env.NEXT_PUBLIC_MONGODB_URI;
const dbName = process.env.DB_NAME;

export const collectionNameObj = {
  USERS_COLLECTION: "users",
  NEWS_COLLECTION: "news",
  COMMENTS_COLLECTION: "comments",
  SAVED_NEWS_COLLECTION: "savedNews",
  SCIENCE_POST_COLLECTION: "science",
  SAVED_SCIENCE_POST: "savedScience",
  COMMENT_REACT_COLLECTION: "commentReact",
};

// 🔧 Use global variable to prevent multiple connections in dev
const globalForMongo = globalThis;

let client;
let isConnected = false;

if (!globalForMongo.mongoClient) {
  client = new MongoClient(uri, {
    // ✅ Removed `strict: true` to allow `.distinct()` and other commands
    serverApi: { version: "1", strict: false },
  });
  globalForMongo.mongoClient = client;
} else {
  client = globalForMongo.mongoClient;
}

export async function dbConnect(collectionName) {
  if (!isConnected) {
    await client.connect();
    isConnected = true;
  }
  return client.db(dbName).collection(collectionName);
}

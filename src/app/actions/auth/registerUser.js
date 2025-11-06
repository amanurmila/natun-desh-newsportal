// app/actions/auth/registerUser.js
"use server";

import bcrypt from "bcrypt";
import { dbConnect, collectionNameObj } from "@/lib/dbConnect";

export const registerUser = async (payload) => {
  const userCollection = await dbConnect(collectionNameObj.USERS_COLLECTION);

  const { email, password, name } = payload;
  if (!email || !password || !name)
    return { success: false, message: "Missing fields" };

  const existingUser = await userCollection.findOne({ email });
  if (existingUser) return { success: false, message: "User already exists" };

  const hashedPassword = await bcrypt.hash(password, 10);

  await userCollection.insertOne({
    email,
    name,
    password: hashedPassword,
    role: "user", // ✅ Default role
    createdAt: new Date(),
  });

  return { success: true };
};

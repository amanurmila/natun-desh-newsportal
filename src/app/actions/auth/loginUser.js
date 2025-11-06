// app/actions/auth/loginUser.js
"use server";

import bcrypt from "bcrypt";
import { dbConnect, collectionNameObj } from "@/lib/dbConnect";

export const loginUser = async ({ email, password }) => {
  const userCollection = await dbConnect(collectionNameObj.USERS_COLLECTION);
  const user = await userCollection.findOne({ email });

  if (!user) return null;

  const passwordMatch = await bcrypt.compare(password, user.password);
  if (!passwordMatch) return null;

  return user;
};

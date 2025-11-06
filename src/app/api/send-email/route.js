// app/api/send-email/route.js
export const runtime = "nodejs"; // ensure node runtime (nodemailer won't work on edge)

import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { MongoClient } from "mongodb"; // optional

// --- Helper: escape HTML to avoid injection into the email HTML ---
function escapeHtml(unsafe = "") {
  return String(unsafe)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// --- Setup nodemailer transporter using env vars ---
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// (optional) cached MongoDB connection for serverless friendliness
let cachedClient = globalThis._mongoClient || null;
let cachedDb = globalThis._mongoDb || null;
async function connectToDatabase(uri) {
  if (cachedDb) return { client: cachedClient, db: cachedDb };
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db(); // uses DB from URI or default
  cachedClient = client;
  cachedDb = db;
  globalThis._mongoClient = cachedClient;
  globalThis._mongoDb = cachedDb;
  return { client, db };
}

export async function POST(req) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // In dev, optionally verify transporter for helpful logs (don't block in prod)
    if (process.env.NODE_ENV !== "production") {
      try {
        await transporter.verify();
        console.log("SMTP transporter verified");
      } catch (err) {
        console.warn(
          "SMTP transporter verification failed:",
          err.message || err
        );
      }
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");

    const htmlBody = `
      <div style="font-family: system-ui, Arial; line-height:1.4; color:#111;">
        <h3>New contact form message</h3>
        <p><strong>From:</strong> ${safeName} &lt;${safeEmail}&gt;</p>
        <p><strong>Message:</strong></p>
        <div style="padding:10px;border-left:3px solid #ddd;background:#fafafa;">
          ${safeMessage}
        </div>
        <hr/>
        <p style="font-size:12px;color:#666;">Sent from your Next.js site</p>
      </div>
    `;

    // send email
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: process.env.EMAIL_TO,
      subject: `Contact form message from ${safeName}`,
      text: `${name} <${email}>:\n\n${message}`,
      html: htmlBody,
    });

    // OPTIONAL: save to MongoDB if MONGODB_URI is present
    if (process.env.MONGODB_URI) {
      try {
        const { db } = await connectToDatabase(process.env.MONGODB_URI);
        await db.collection("contactMessages").insertOne({
          name,
          email,
          message,
          createdAt: new Date(),
        });
      } catch (dbErr) {
        console.warn(
          "Failed to save contact message to MongoDB:",
          dbErr.message || dbErr
        );
        // don't fail entire request if DB save fails
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Error in send-email route:", err);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { loginUser } from "@/app/actions/auth/loginUser";
import { collectionNameObj, dbConnect } from "./dbConnect";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        const user = await loginUser(credentials);

        if (user) {
          return {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            role: user.role,
            image: user.image ?? null,
          };
        }

        return null;
      },
    }),

    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],

  pages: {
    signIn: "/auth/login",
  },

  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google") {
        const { email, name, image } = user;
        const userCollection = await dbConnect(
          collectionNameObj.USERS_COLLECTION
        );

        const isExist = await userCollection.findOne({ email });
        if (!isExist) {
          await userCollection.insertOne({
            email,
            name,
            image,
            provider: "google",
            role: "user", // ✅ Default role
            blocked: false, // ✅ Default to not blocked
            createdAt: new Date(),
          });
        }
      }

      return true;
    },

    async jwt({ token, user }) {
      const userCollection = await dbConnect(
        collectionNameObj.USERS_COLLECTION
      );
      const dbUser = await userCollection.findOne({ email: token.email });

      if (user) {
        token.id = user.id || user._id?.toString(); // ✅ Set user id
      } else if (dbUser) {
        token.id = dbUser._id.toString(); // ✅ Fallback to DB user id
      }

      token.role = dbUser?.role ?? "user"; // ✅ Default role
      token.blocked = dbUser?.blocked ?? false; // ✅ Blocked status

      return token;
    },

    async session({ session, token }) {
      session.user.id = token.id; // ✅ Fix: Add user id to session
      session.user.role = token.role;
      session.user.blocked = token.blocked;
      return session;
    },
  },

  session: {
    strategy: "jwt",
  },
};

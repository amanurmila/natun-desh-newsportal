import NextAuthProvider from "@/providers/NextAuthProvider";

export default async function AuthContextWrapper({ children }) {
  return <NextAuthProvider>{children}</NextAuthProvider>;
}

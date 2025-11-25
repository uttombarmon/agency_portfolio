import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { compare } from "bcryptjs";

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/admin/login",
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        // Note: db.query.users might not be available if using postgres-js directly without schema mode or if schema export is different.
        // Using db.select().from(users)... is safer if query builder isn't fully typed yet.
        // But with { schema } passed to drizzle(), db.query should work.
        const userResult = await db.query.users.findFirst({
          where: eq(users.email, credentials.email),
        });

        if (!userResult) {
          return null;
        }

        const isPasswordValid = await compare(
          credentials.password,
          userResult.passwordHash
        );

        if (!isPasswordValid) {
          return null;
        }

        return {
          id: userResult.id,
          email: userResult.email,
          name: userResult.name,
          role: userResult.role,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.role = token.role as string;
        session.user.id = token.id as string;
      }
      return session;
    },
  },
};

import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import Credentials from "next-auth/providers/credentials";
import Email from "next-auth/providers/email";
import GitHub from "next-auth/providers/github";
import bcrypt from "bcryptjs";

import { prisma } from "@/lib/prisma";
import { signinSchema } from "@/lib/validators";

const credentialsSchema = signinSchema;

export const {
  handlers: { GET, POST },
  auth,
  signIn,
  signOut,
} = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: "database",
  },
  trustHost: true,
  secret: process.env.AUTH_SECRET,
  providers: [
    Email({
      name: "Email",
      from: process.env.EMAIL_FROM,
      sendVerificationRequest: async ({ identifier, url }) => {
        console.log(`Magic link for ${identifier}: ${url}`);
      },
    }),
    Credentials({
      name: "Credentials",
      authorize: async (credentials) => {
        const result = credentialsSchema.safeParse(credentials);
        if (!result.success) {
          console.warn("Invalid credentials", result.error.flatten().fieldErrors);
          return null;
        }

        const { email, password } = result.data;
        const user = await prisma.user.findUnique({ where: { email } });

        if (!user || !user.hashedPassword) {
          return null;
        }

        const isValid = await bcrypt.compare(password, user.hashedPassword);

        if (!isValid) {
          return null;
        }

        return user;
      },
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
    }),
    ...(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET
      ? [
          GitHub({
            clientId: process.env.GITHUB_CLIENT_ID!,
            clientSecret: process.env.GITHUB_CLIENT_SECRET!,
          }),
        ]
      : []),
  ],
  callbacks: {
    async session({ session, user }) {
      if (session.user) {
        session.user.id = user.id;
        session.user.name = user.name;
        session.user.email = user.email;
        session.user.onboardingCompleted = user.onboardingCompleted;
        session.user.hasPassword = Boolean(user.hashedPassword);
      }

      return session;
    },
  },
});

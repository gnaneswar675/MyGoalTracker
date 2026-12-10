import { auth, currentUser } from "@clerk/nextjs/server";

export function isClerkConfigured(): boolean {
  const pk = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  const sk = process.env.CLERK_SECRET_KEY;
  return Boolean(pk && sk && !pk.includes("your_clerk") && !sk.includes("your_clerk"));
}

export async function getAuthenticatedUser() {
  if (!isClerkConfigured()) {
    return { userId: null, email: null, fullName: null };
  }
  const { userId } = await auth();
  if (!userId) {
    return { userId: null, email: null, fullName: null };
  }
  const user = await currentUser();
  return {
    userId,
    email: user?.emailAddresses?.[0]?.emailAddress ?? null,
    fullName:
      [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
      user?.username ||
      null,
  };
}

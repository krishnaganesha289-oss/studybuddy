import { auth } from "@clerk/nextjs/server";

const hasClerk =
  typeof process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY === "string" &&
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY.startsWith("pk_");

export async function getUserId(): Promise<string> {
  if (!hasClerk) {
    return "student_krishna";
  }
  try {
    const { userId } = await auth();
    return userId || "student_krishna";
  } catch {
    return "student_krishna";
  }
}

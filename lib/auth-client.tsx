"use client";

import { useUser as useClerkUser, UserButton as ClerkUserButton } from "@clerk/nextjs";
import React from "react";

const hasClerk =
  typeof process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY === "string" &&
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY.startsWith("pk_");

export function useAppUser() {
  if (hasClerk) {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const { user, isLoaded, isSignedIn } = useClerkUser();
    return {
      user: user
        ? {
            id: user.id,
            firstName: user.firstName || "Student",
            email: user.primaryEmailAddress?.emailAddress,
          }
        : null,
      isLoaded,
      isSignedIn,
    };
  }

  // Instant local mode fallback
  return {
    user: {
      id: "student_krishna",
      firstName: "Krishna",
      email: "krishnaganesha289@gmail.com",
    },
    isLoaded: true,
    isSignedIn: true,
  };
}

export function AppUserButton() {
  if (hasClerk) {
    return <ClerkUserButton afterSignOutUrl="/" />;
  }

  return (
    <div className="flex items-center gap-2 bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-full text-xs font-semibold border border-indigo-100">
      <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
      Krishna
    </div>
  );
}

import Link from "next/link";
import { SignIn } from "@clerk/nextjs";
import { ArrowLeft, Target } from "lucide-react";
import { FloatingAmbient } from "@/components/tracker/FloatingAmbient";

export const dynamic = "force-dynamic";

export default function SignInPage() {
  const pk = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  const hasClerk = Boolean(pk) && !pk?.includes("your_clerk");

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-zinc-50 dark:bg-zinc-950 px-4 py-8 sm:py-12 overflow-x-clip">
      <FloatingAmbient />
      <div className="relative z-10 w-full max-w-md mb-6 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Goal Tracker
        </Link>
        <div className="inline-flex items-center gap-2 text-sm font-bold text-zinc-900 dark:text-zinc-100">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm">
            <Target className="h-4 w-4" />
          </span>
          Goal Tracker
        </div>
      </div>

      <div className="relative z-10 w-full flex justify-center">

      {hasClerk ? (
        <SignIn
          routing="path"
          path="/sign-in"
          signUpUrl="/sign-up"
          forceRedirectUrl="/"
        />
      ) : (
        <div className="w-full max-w-md rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 text-center space-y-3">
          <h1 className="text-lg font-semibold">Clerk Authentication Setup</h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Add <code>NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY</code> and{" "}
            <code>CLERK_SECRET_KEY</code> to your <code>.env</code> file
            to enable Clerk Sign In.
          </p>
          <Link
            href="/"
            className="inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Return to Landing Page
          </Link>
        </div>
      )}
      </div>
    </div>
  );
}

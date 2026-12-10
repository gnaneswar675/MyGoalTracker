import Link from "next/link";
import { SignIn } from "@clerk/nextjs";
import { ArrowLeft, Target } from "lucide-react";

export const dynamic = "force-dynamic";

export default function SignInPage() {
  const pk = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  const hasClerk = Boolean(pk) && !pk?.includes("your_clerk");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-50 dark:bg-zinc-950 px-4 py-12">
      <div className="w-full max-w-md mb-6 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Goal Tracker
        </Link>
        <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400">
          <Target className="h-4 w-4" />
          Goal Tracker
        </div>
      </div>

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
  );
}

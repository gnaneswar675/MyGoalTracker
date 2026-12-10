import { getAuthenticatedUser, isClerkConfigured } from "@/lib/auth";
import { LandingTrackerApp } from "@/components/tracker/LandingTrackerApp";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const hasClerk = isClerkConfigured();
  const { userId } = await getAuthenticatedUser();

  return <LandingTrackerApp isSignedIn={Boolean(userId)} hasClerk={hasClerk} />;
}

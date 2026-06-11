import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { SignInButton, UserButton } from "@clerk/nextjs";

export async function SiteNav() {
  const { userId } = await auth();

  return (
    <header className="sticky top-0 z-30 border-b border-aqua-100 bg-white/80 backdrop-blur">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">💧</span>
          <span className="text-lg font-bold tracking-tight text-aqua-800">
            AquaCycle
          </span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/about"
            className="rounded-full px-3 py-2 text-sm font-medium text-aqua-700 hover:bg-aqua-50"
          >
            About
          </Link>
          <Link
            href="/learn"
            className="rounded-full px-3 py-2 text-sm font-medium text-aqua-700 hover:bg-aqua-50"
          >
            Learn
          </Link>
          {userId ? (
            <>
              <Link
                href="/dashboard"
                className="rounded-full px-3 py-2 text-sm font-medium text-aqua-700 hover:bg-aqua-50"
              >
                Dashboard
              </Link>
              <Link
                href="/chat"
                className="ml-1 rounded-full bg-aqua-500 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-aqua-600"
              >
                Chat
              </Link>
              <div className="ml-2">
                <UserButton />
              </div>
            </>
          ) : (
            <SignInButton mode="modal">
              <button className="ml-1 rounded-full bg-aqua-500 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-aqua-600">
                Sign in
              </button>
            </SignInButton>
          )}
        </div>
      </nav>
    </header>
  );
}

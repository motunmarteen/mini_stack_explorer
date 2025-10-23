"use client";

import { useStacks } from "@/hooks/use-stacks";
import { redirect } from "next/navigation";

/**
 * Homepage component for the Stacks Blockchain Explorer
 * Handles wallet connection state and provides navigation
 * Built for LearnWeb3 Stacks Developer Degree - October 2025
 */
export default function Home() {
  const { userData } = useStacks();

  if (!userData) {
  return (
      <main className="flex min-h-screen flex-col items-center gap-8 p-24">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Stacks Blockchain Explorer</h1>
          <p className="text-xl text-gray-400 mb-8">
            Connect your wallet or search for an address to explore the Stacks blockchain
          </p>
          <div className="flex flex-col items-center gap-4">
            <div className="text-sm text-gray-500">
              Try searching for: <code className="bg-gray-800 px-2 py-1 rounded">SP2AWE8GJ52MKEAGGBTTNEEXZSM9VF8CTYK7ZCZDC</code>
            </div>
        </div>
        </div>
      </main>
  );
  }

  // Redirect connected users to their transaction history
  redirect(`/${userData.profile.stxAddress.mainnet}`);
}

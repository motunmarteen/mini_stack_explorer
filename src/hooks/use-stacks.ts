import {
  AppConfig,
  showConnect,
  type UserData,
  UserSession,
} from "@stacks/connect";
import { useEffect, useState } from "react";

/**
 * Custom hook for managing Stacks wallet connection
 * Handles wallet connection, disconnection, and session management
 * Built as part of LearnWeb3 Stacks Developer Degree - October 2025
 */
export function useStacks() {
  // State to track the current user's wallet data
  const [userData, setUserData] = useState<UserData | null>(null);

  // Configure the Stacks app with necessary permissions
  const appConfig = new AppConfig(["store_write"]);

  // Initialize user session for wallet management
  const userSession = new UserSession({ appConfig });

  // Handle corrupted session data gracefully
  try {
    if (typeof window !== 'undefined' && userSession.isUserSignedIn()) {
      // Validate existing session data
      userSession.loadUserData();
    }
  } catch (error) {
    // Clear any corrupted session data
    userSession.signUserOut();
  }

  /**
   * Initiates wallet connection flow
   * Uses Stacks Connect to show wallet selection modal
   */
  function connectWallet() {
    showConnect({
      appDetails: {
        name: "Stacks Blockchain Explorer",
        icon: "https://cryptologos.cc/logos/stacks-stx-logo.png",
      },
      onFinish: () => {
        // Reload page to refresh user session state
        window.location.reload();
      },
      userSession,
    });
  }

  /**
   * Disconnects the current wallet and clears user data
   */
  function disconnectWallet() {
    userSession.signUserOut();
    setUserData(null);
  }

  // Handle session restoration on app load
  useEffect(() => {
    try {
      if (userSession.isUserSignedIn()) {
        // Load existing user data if already signed in
        setUserData(userSession.loadUserData());
      } else if (userSession.isSignInPending()) {
        // Handle pending sign-in flow
        userSession.handlePendingSignIn().then((userData) => {
          setUserData(userData);
        });
      }
    } catch (error) {
      // Handle corrupted session data gracefully
      console.warn("Session data corrupted, clearing...", error);
      userSession.signUserOut();
      setUserData(null);
    }
  }, []);

  // Return wallet connection utilities
  return { userData, connectWallet, disconnectWallet };
}

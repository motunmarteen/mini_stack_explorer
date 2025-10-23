/**
 * Utility functions for formatting Stacks blockchain data
 * Provides user-friendly display formatting for addresses and transaction IDs
 * Built for LearnWeb3 Stacks Developer Degree - October 2025
 */

/**
 * Abbreviates a Stacks address for display
 * Shows first 5 and last 5 characters with ellipsis
 * @param address - Full Stacks address (41 characters)
 * @returns Abbreviated address string
 */
export function abbreviateAddress(address: string) {
  return `${address.substring(0, 5)}...${address.substring(36)}`;
}

/**
 * Abbreviates a transaction ID for display
 * Shows first 5 and last 5 characters with ellipsis
 * @param txnId - Full transaction ID (67 characters)
 * @returns Abbreviated transaction ID string
 */
export function abbreviateTxnId(txnId: string) {
  return `${txnId.substring(0, 5)}...${txnId.substring(62)}`;
}

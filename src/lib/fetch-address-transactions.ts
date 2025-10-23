/**
 * Input parameters for fetching address transactions
 */
interface FetchAddressTransactionsArgs {
  address: string;
  offset?: number;
}

/**
 * Response structure from Hiro's Stacks API
 * Contains paginated transaction data with metadata
 */
export interface FetchAddressTransactionsResponse {
  limit: number;
  offset: number;
  total: number;
  results: Array<{
    tx: Transaction;
    stx_sent: string;
    stx_received: string;
    events: {
      stx: TransactionEvent;
      ft: TransactionEvent;
      nft: TransactionEvent;
    };
  }>;
}

/**
 * Base transaction interface shared by all Stacks transaction types
 * Defines common properties for blockchain transactions
 */
interface BaseTransaction {
  tx_id: string;
  nonce: number;
  sender_address: string;
  block_hash: string;
  parent_block_hash: string;
  block_height: number;
  block_time: number;
  tx_status: string;
  tx_type:
    | "coinbase"
    | "token_transfer"
    | "smart_contract"
    | "contract_call"
    | "poison_microblock";
}

interface CoinbaseTransaction extends BaseTransaction {
  tx_type: "coinbase";
}

interface TokenTransferTransaction extends BaseTransaction {
  tx_type: "token_transfer";
  token_transfer: {
    recipient_address: string;
    amount: string;
  };
}

interface SmartContractTransaction extends BaseTransaction {
  tx_type: "smart_contract";
  smart_contract: {
    clarity_version: number;
    contract_id: string;
  };
}

interface ContractCallTransaction extends BaseTransaction {
  tx_type: "contract_call";
  contract_call: {
    contract_id: string;
    function_name: string;
  };
}

interface PoisonMicroblockTransaction extends BaseTransaction {
  tx_type: "poison_microblock";
}

export type Transaction =
  | CoinbaseTransaction
  | TokenTransferTransaction
  | SmartContractTransaction
  | ContractCallTransaction
  | PoisonMicroblockTransaction;

interface TransactionEvent {
  transfer: number;
  mint: number;
  burn: number;
}

/**
 * Fetches transaction history for a given Stacks address
 * Integrates with Hiro's Stacks API for real-time blockchain data
 * Built for LearnWeb3 Stacks Developer Degree - October 2025
 * 
 * @param address - The Stacks address to fetch transactions for
 * @param offset - Pagination offset for loading more transactions
 * @returns Promise with paginated transaction data
 */
export async function fetchAddressTransactions({
  address,
  offset = 0,
}: FetchAddressTransactionsArgs): Promise<FetchAddressTransactionsResponse> {
  const url = `https://api.hiro.so/extended/v2/addresses/${address}/transactions?limit=20&offset=${offset}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch address transactions");
  }

  const data = await response.json();
  return data as FetchAddressTransactionsResponse;
}

export type IdentifyBalanceRequest = {
  identityAddress: {
    address: string;
    chain: string;
  };
  nfts: {
    crypto_address: {
      address: string;
      chain: string;
    };
    network: string;
  }[];
};

export type IdentifyBalanceResponse = {
  nfts: {
    contract: {
      crypto_address: {
        address: string;
        chain: string;
      };
      network: string;
    };
    tokens: {
      token_address: string;
      token_id: string;
      owner_of: string;
      block_number: string;
      block_number_minted: string;
      token_hash: string;
      amount: string;
      possible_spam: boolean;
      contract_type: string;
      name: string;
      symbol: string;
      token_uri: string;
      metadata: TokenURIData | null;
      last_token_uri_sync: string;
      last_metadata_sync: string;
      minter_address: string;
      verified_collection: boolean;
    }[];
  }[];
};

export type TokensOrdinalsResponse = {
  ok: boolean;
  results: number[];
};

export type TokenInfoResponse = {
  ok: boolean;
  results: {
    tokenInfo: {
      owner: string;
      tokenId: number;
      tokenURI: string;
      tokenURIData: TokenURIData;
    };
  };
};

export type TokenURIData = {
  id: number;
  name: string;
  description: string;
  external_url: string;
  image: string;
  attributes: {
    trait_type: "Number" | "X" | "Y";
    value: string;
  }[];
  arteq: {
    thekiss: {
      artwork: {
        attributes: {
          fractional: {
            type: "grid";
            columns: "100";
            rows: "100";
          };
        };
        data: {
          size: string;
          type: string;
          url: string;
        }[];
      };
      token: {
        attributes: {
          fraction: {
            x: string;
            col: string;
            column: string;
            y: string;
            row: string;
          };
        };
        data: {
          tile: {
            size: string;
            type: "image/png";
            url: string;
          }[];
          nft: {
            size: string;
            type: "image/png";
            url: string;
          }[];
        };
      };
    };
  };
};

export type TransferTokenRequest = {
  token_id: string;
  to_address: string;
};

export type TicketVoucherResponse = {
  code: string;
  owner_address: string;
  valid_from_ts: string;
  expire_ts: string;
  redeemed: boolean;
  disabled: boolean;
  remarks: null;
  insert_ts: string;
  last_update_ts: string;
};

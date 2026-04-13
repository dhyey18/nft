export interface ISearchResultInput {
	ok: Boolean;
	results: ISearchDedicationInput[];
}

export interface ISearchDedicationInput {
	address: string;
	first_name: string;
	last_name: string;
}

export interface INftsInput {
	nfts: {
		contract: {
			crypto_address: { address: string; chain: string };
			network: string;
		};
		tokens: ITokenDetailInput[];
	}[];
}

export interface ITokenDetailInput {
	amount: string;
	block_number: string;
	block_number_minted: string;
	contract_type: string;
	last_metadata_sync: string;
	last_token_uri_sync: string;
	metadata: {
		description: string;
		external_url: string;
		id: number;
		image: string;
		name: string;
		arteq: any;
		attributes: IAttribute[];
	};
	minter_address: string;
	name: string;
	owner_of: string;
	possible_spam: boolean;
	symbol: string;
	token_address: string;
	token_hash: string;
	token_id: string;
	token_uri: string;
}

export interface IOrdinalsInput {
	ok: boolean;
	results?: number[];
}

export interface ITokenInfoResultInput {
	ok: boolean;
	results?: { tokenInfo: ITokenInfoInput };
}

export interface ITokenInfoInput {
	contract: {
		address: string;
		chain: 'ETHEREUM';
		network: 'MAINNET';
	};
	owner: string;
	tokenId: number;
	tokenURI: string;
	tokenURIData: {
		arteq: IArteqInput;
		attributes: IAttribute[];
		description: string;
		external_url: string;
		id: number;
		image: string;
		name: string;
	};
}

export interface IArteqInput {
	thekiss: {
		artwork: {
			attributes: {};
			data: {};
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
				nft: {
					size: string;
					type: string;
					url: string;
				}[];
				tile: {
					size: string;
					type: string;
					url: string;
				}[];
			};
		};
	};
}

export interface IAttribute {
	trait_type: 'Number' | 'X' | 'Y';
	value: string;
}

export interface IRandomDedicationInput {
	ok: boolean;
	results?: IRandomDedication[];
}

export interface IRandomDedication {
	from_who: string;
	message: string;
	ordinal_id?: number;
	to_whom: string;
	token_id: string;
}

export interface IDedicationDetail {
	tile: string;
	position: string;
	id: string;
}

export interface ISingleDedicationInput {
	ok: true;
	results: {
		dedication: ISingleDedication;
	};
}

export interface ISingleDedication {
	from: string;
	to: string;
	message: string;
	reference: string;
	is_public: boolean;
}

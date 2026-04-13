declare global {
	interface Document {}

	interface HTMLElement {}
	interface Window {
		BASE_URL: string;
		SKEPTIC_CONNECT_CHAIN: string;
		SKEPTIC_CONNECT_NETWORK: string;
		artDropContract: string;
		SKEPTIC_CONNECT_SERVICES_BASE_URL: string;
	}
}
export {};

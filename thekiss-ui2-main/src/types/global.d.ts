/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Document {}
  interface HTMLElement {}
  interface ReCaptchaInstance {
    ready: (cb: () => any) => any;
    execute: (
      sitekey: string,
      options: ReCaptchaExecuteOptions
    ) => Promise<string>;
    render: (id: string, options: ReCaptchaRenderOptions) => any;
  }

  interface ReCaptchaExecuteOptions {
    action: string;
  }

  interface ReCaptchaRenderOptions {
    sitekey: string;
    size: "invisible" | "explicit";
  }
  interface Window {
    clipboardData: DataTransfer;
    captchaOnLoad: () => void;
    grecaptcha: { enterprise: ReCaptchaInstance };
    unzer: any;
    unzerInstance: any;
    unzerPublicKey: string;
    CookieFirst: any;
  }
}
export {};

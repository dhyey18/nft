export type RestrictKeys<M, T> = {
  [K in keyof M]: K extends keyof T ? T[K] : never;
};

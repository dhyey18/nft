export const roundToDecimals = (num, decimals = 5) => {
  const numStr = String(num);
  const [intPart, floatPart] = numStr.split(".");

  return `${intPart}.${floatPart.slice(0, decimals)}`;
};

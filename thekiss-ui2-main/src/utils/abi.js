import peg from "pegjs";
import { abiGrammar } from "./abi.peg";

export const toJson = (compactAbiStr) => {
  try {
    // console.log({ compactAbiStr });
    const pegParser = peg.generate(abiGrammar);
    const abiJson = [pegParser.parse(compactAbiStr)];
    abiJson.forEach((a) => {
      a.payable = a.stateMutability === "payable";
      if (!Array.isArray(a.inputs)) {
        a.inputs = [a.inputs];
      }
      if (!Array.isArray(a.outputs)) {
        a.outputs = [a.outputs];
      }
    });
    // console.log({ abiJson });
    return abiJson;
  } catch (e) {
    console.error(e);
    throw e;
  }
};

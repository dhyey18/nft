import { SetStateAction, useCallback, useRef } from "react";
import useStateCallback, { StateCallback } from "./useStateCallback";

export function useControlledState<T>(
  onChange: ((value: T) => void) | undefined,
  defaultValue: T,
  value?: T
): [T, (state: SetStateAction<T>, cb?: StateCallback<T> | undefined) => void] {
  const [stateValue, setStateValue] = useStateCallback(value || defaultValue);
  const isControlled = value !== undefined;
  // Internal state reference for useCallback
  const stateRef = useRef(stateValue);

  const setValue = useCallback(
    (v: SetStateAction<T>, cb?: StateCallback<T> | undefined) => {
      const onChangeCaller = (val: T) => {
        if (onChange) {
          if (!Object.is(stateRef.current, val)) {
            onChange(val);
          }
        }
        if (!isControlled) {
          stateRef.current = val;
        }
      };

      if (typeof v === "function") {
        const updateFunction = (oldValue: T) => {
          // eslint-disable-next-line @typescript-eslint/ban-types
          const interceptedValue = (v as Function)(
            isControlled ? stateRef.current : oldValue
          );
          onChangeCaller(interceptedValue);
          if (!isControlled) {
            return interceptedValue;
          }
          return oldValue;
        };
        setStateValue(updateFunction, cb);
      } else {
        if (!isControlled) {
          setStateValue(v, cb);
        }
        onChangeCaller(v);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isControlled, onChange]
  );

  if (value != undefined) {
    stateRef.current = value;
  }

  return [value != undefined ? value : stateValue, setValue];
}

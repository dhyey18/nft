import {
  SetStateAction,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

export type StateCallback<S> = (s: S) => void;

export default function useStateCallback<S>(
  initialState: S | (() => S)
): [S, (state: SetStateAction<S>, cb?: StateCallback<S> | undefined) => void] {
  const [state, setState] = useState(initialState);
  const cbRef = useRef<StateCallback<S> | null | undefined>(null); // init mutable ref container for callbacks

  const setStateCallback = useCallback(
    (state: SetStateAction<S>, cb?: StateCallback<S>) => {
      cbRef.current = cb; // store current, passed callback in ref
      setState(state);
    },
    []
  ); // keep object reference stable, exactly like `useState`

  useEffect(() => {
    // cb.current is `null` on initial render,
    // so we only invoke callback on state *updates*
    if (cbRef.current) {
      cbRef.current(state);
      cbRef.current = null; // reset callback after execution
    }
  }, [state]);

  return [state, setStateCallback];
}

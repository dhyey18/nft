import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import useLatestCallback from "./useLatestCallback";

export default function useTimer(
  callback: (time: number) => void,
  onDone: () => void,
  duration: number,
  interval: number
) {
  const savedCallback = useRef(callback);
  const [done, setDone] = useState(false);
  const timerId = useRef<NodeJS.Timeout>();
  const onDoneCallback = useLatestCallback(onDone);

  // Remember the latest callback if it changes.
  useLayoutEffect(() => {
    savedCallback.current = callback;
  });
  const restart = useCallback(() => {
    // Don't schedule if no delay is specified.
    if (!interval || !duration) {
      setDone(true);
      return -1;
    }
    setDone(false);
    let dur = duration;
    savedCallback.current(dur);
    timerId.current = setInterval(() => {
      dur = dur - interval / 1000.0;
      savedCallback.current(Math.round(dur));
      if (dur === 0) {
        setDone(true);
        onDoneCallback?.();
        clearInterval(timerId.current);
      }
    }, interval);
  }, [duration, interval, onDoneCallback]);

  // Set up the interval.
  useEffect(() => {
    restart();
    return () => {
      if (timerId.current) clearInterval(timerId.current);
    };
  }, [restart]);
  return { done, restart };
}

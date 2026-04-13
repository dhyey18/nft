import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { CircularProgress } from "@mui/material";
import { getTimeDistance } from "../../utils/datetime";
import { useServerNow } from "../../services/api/time.service";

export const IfCountdown = ({ due, children }) => {
  const [remaining, setRemaining] = useState(null);
  const { serverNow, isFetching } = useServerNow();
  const now = serverNow ?? Math.floor(Date.now() / 1e3);

  useEffect(() => {
    setRemaining(Math.max(due - now, 0));
    const intervalHandler = setInterval(() => {
      setRemaining((was) => {
        if (was === null) {
          return was;
        }
        if (was <= 0) {
          clearInterval(intervalHandler);
          return was;
        }
        return was - 1;
      });
    }, 1e3);

    return () => clearInterval(intervalHandler);
  }, [due, setRemaining]);

  if (isFetching || Number.isNaN(due) || Number.isNaN(remaining)) {
    return <CircularProgress size={20} color="black" />;
  }

  const { seconds, minutes } = getTimeDistance(remaining);

  return !due || remaining <= 0 ? children : `${minutes}:${seconds}`;
};

IfCountdown.propTypes = {
  due: PropTypes.number,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
};

IfCountdown.defaultProps = {
  due: null,
  children: null,
};

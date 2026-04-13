import { useState } from "react";
import clsx from "clsx";
import { Link } from "react-router-dom";
import { useStyles } from "./styles";
import { paths } from "../../../routes/paths";

export const StickyBuyButton = () => {
  const classes = useStyles();
  const [isMinimized, setIsMinimized] = useState(false);

  return (
    <div className={classes.root}>
      <Link
        to={paths.buyModal}
        className={clsx(classes.button, classes.mainButton, {
          minimized: isMinimized,
        })}
      >
        Buy Your NFT
      </Link>
      <button
        type="button"
        className={clsx(classes.button, classes.minimize)}
        onClick={() => setIsMinimized((was) => !was)}
      >
        {isMinimized ? "<" : ">"}
      </button>
    </div>
  );
};

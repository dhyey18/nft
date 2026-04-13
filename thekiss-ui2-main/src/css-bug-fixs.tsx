import { useEffect } from "react";

function calcVh() {
  document.documentElement.style.setProperty(
    "--100vh",
    window.innerHeight + "px"
  );
}

export default function CssBugFixes() {
  useEffect(() => {
    /**
     * Fix iOS 100vh bug (Unlike PostCSS-based solutions,
     * this JS-based solution allows var(--100vh) to be used inside calc())
     */
    window.addEventListener("resize", calcVh);
    calcVh();

    /**
     * Chrome has a bug with transitions on load since 2012!
     *
     * To prevent a "pop" of content, you have to disable all transitions until
     * the page is done loading.
     *
     * https://lab.laukstein.com/bug/input
     * https://twitter.com/timer150/status/1345217126680899584
     */
    document.body.classList?.remove("loading");

    return () => {
      window.removeEventListener("resize", calcVh);
    };
  }, []);

  return <></>;
}

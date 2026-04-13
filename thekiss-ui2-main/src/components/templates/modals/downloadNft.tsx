import { useUI } from "@/services/managed-ui";
import { ReactNode } from "react";

interface Props {
  children?: ReactNode;
}

type Args = [string, string];

const DownloadNft: React.FC<Props> = () => {
  const { modalView } = useUI();
  const args = modalView.args as Args;
  const image = args[0];
  const tile = args[1];

  return (
    <div className="mx-auto w-full max-w-[640px] overflow-hidden p-6 md:p-20">
      <div className="flex w-full items-center justify-center gap-8">
        <a
          target="_blank"
          rel="noreferrer"
          href={image || "/assets/token0.png"}
          className=" font-bold"
        >
          <img
            src={image || "/assets/token0.png"}
            className=" w-40 object-cover"
          />
        </a>
        {tile ? (
          <a
            target="_blank"
            rel="noreferrer"
            href={tile}
            className=" font-bold"
          >
            <img src={tile} className=" w-40 object-cover" />
          </a>
        ) : null}
      </div>
    </div>
  );
};

export default DownloadNft;

import PageTitle from "@/components/templates/content/page-title";
import Section from "@/components/templates/content/section";
import Spinner from "@/components/ui/spinner";
import useCms from "@/hooks/useCms";
import { CMS_BASE_URL } from "@/utils/cms-constants";

interface Props {}

const PartnersPage: React.FC<Props> = () => {
  const { partnersData } = useCms();

  if (!partnersData?.data) {
    return (
      <div className="flex h-full min-h-[30rem] w-full items-center justify-center">
        <Spinner variant={"primary"} size={"md"} className="" />
      </div>
    );
  }

  const data = partnersData.data.attributes;

  return (
    <div className="relative mx-auto w-full max-w-3xl">
      <PageTitle title={data.title || "Our partners"} />
      <Section>
        {data.description ||
          ` Promoting the NFT collection by sharing it with their network and
        collaborating with The Kiss NFT to raise awareness.`}
      </Section>
      <div className="flex h-max w-full flex-wrap gap-2 rounded-[10px] bg-black p-2 md:gap-4 md:p-4">
        {data.partners.map((partner) => (
          <div
            key={partner.id}
            className="relative w-[calc(33.33%-5.5px)] pt-[19.2%] md:w-[calc(25%-12px)] md:pt-[14.5%]"
          >
            <div className="absolute inset-0 h-full w-full">
              <a
                href={partner.url}
                target="_blank"
                rel="noreferrer"
                className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[10px] bg-[#0d0d0d]"
              >
                <img
                  src={`${CMS_BASE_URL}${partner.logo.data.attributes.url}`}
                  alt={partner.title}
                  srcSet={`${CMS_BASE_URL}${partner.logo_2x.data.attributes.url}`}
                  className="max-w-[80%] object-cover"
                />
              </a>
            </div>
          </div>
        ))}
      </div>
      {/* <Image src="/assets/partners.png" alt="Our Partners" align="fill" /> */}
    </div>
  );
};

export default PartnersPage;

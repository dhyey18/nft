import Card from "@/components/templates/content/card";
import Image from "@/components/templates/content/image";
import PageTitle from "@/components/templates/content/page-title";
import Section from "@/components/templates/content/section";

interface Props {}

const AboutPage: React.FC<Props> = () => {
  return (
    <div className="relative mx-auto w-full max-w-3xl overflow-hidden">
      <PageTitle title="The project" />
      <Section title="A digital declaration of love">
        Gustav Klimt’s iconic masterpiece, The Kiss, is now available for
        purchase as a limited edition NFT. The Belvedere Museum in Vienna has
        transformed this world-famous work of art into a digital form, offering
        10,000 unique NFTs for sale. The high-resolution image was divided into
        a 100 x 100 grid, with each NFT representing a unique fraction of the
        digital image. The process of buying the NFT of The Kiss is simple. The
        NFTs can be purchased at a unit price of 1,850 € using either the
        Ethereum cryptocurrency, a credit card, Paypal. The certificate issued
        for each fraction of the image shows precisely which part of the
        high-resolution digital image was purchased.
      </Section>
      <Section>
        In addition to purchasing the NFT, buyers have the opportunity to
        personalize their connection to this timeless work of art. On the My
        Tokens page, buyers can view their entire NFT and send a dedication to
        their loved ones, which is displayed on the platform and can be viewed
        by everyone. These dedications are a testament to the emotional impact
        that this work of art has had on the buyer and their loved ones. The
        NFTs can be resold on any commercially available NFT sales platform.
        From a collector’s perspective, owning the rarest piece of The Kiss NFT
        holds immense value as its scarcity is determined by its location within
        the high-resolution digital copy of the painting, making it a highly
        sought-after item.
      </Section>
      <Section title="About Belvedere">
        The Austrian Gallery Belvedere is a beacon of cultural richness and
        inspiration, showcasing the beauty and heritage of Austrian art on the
        global stage. Nestled within the historic and picturesque Baroque
        complex of the Upper and Lower Belvedere and its magnificent garden,
        this UNESCO World Heritage Site is a true gem of cultural heritage. With
        an exceptional collection that spans the Middle Ages to the present day,
        the Belvedere is home to the world’s largest collection of paintings by
        the legendary Gustav Klimt, as well as stunning works from the Viennese
        Biedermeier period, the Austrian Baroque, Vienna around 1900, and French
        Impressionism.
      </Section>
      <Image src="/assets/about-1.png" alt="Belvedere Museum" align="fill" />
      <Section>
        As the world moves forward, the Belvedere remains steadfast in its
        commitment to preserving and showcasing its exceptional art collection.
        With continuous development and digitization initiatives, the Belvedere
        is poised to remain a leading museum, providing visitors from around the
        world with a glimpse into the rich heritage of Austrian art and
        inspiring new generations of art lovers for years to come.
      </Section>
      <Card
        src="/assets/about-2.png"
        title="Gustav Klimt, The Kiss"
        caption="(Lovers), 1908/09"
      >
        {`The Kiss (Lovers) by Gustav Klimt is the most famous Austrian painting
        and the highlight of the permanent collection at the Upper Belvedere. It
        shows a couple swathed in richly embellished robes embracing in a meadow
        of flowers on the brink of a precipice. The painting dates from 1907/08
        at the height of Klimt’s “Golden Period” when the artist developed a new
        technique of combining gold leaf with oils and bronze paint.`}
      </Card>
      <Card imageSide="right" src="/assets/about-4.png" title="About artèQ">
        At artèQ, the Donau-Finanz Group has crafted a venture that seamlessly
        blends innovation, technology, and art. This NFT investment fund and
        auction house is on a mission to connect artists, art collectors, and
        investors with the exciting world of digital art. With its
        state-of-the-art online platform, the artèQ Auction House, works of art
        can be traded globally – through auction houses or directly with museums
        and galleries. Backed by an international team of experts in technology,
        finance, and the arts, artèQ offers unparalleled professional support,
        as well as a commitment to staying ahead of the curve in the
        ever-evolving blockchain market.
      </Card>
      <Card imageAlign="top" src="/assets/about-3.png" title="Vault">
        To avoid minting fees and lower gas emission, this collection is
        constituted of a Vault. This means when buying the NFT, the token is
        actually transferred from the Vault to you.
        <br />
        <br />
        <br />
        <strong>Contract ID:</strong>
        <br />
        <br />
        <span className="break-all">
          0x54442d0a5849AC1CFedd78F892154328f2c5b238
        </span>
        <br />
        <br />
        <br />
        <strong>Collection wallet:</strong>
        <br />
        <br />
        <span className="break-all">
          0xd824B100F68Ec5Fa2A97530b2b4FB1f6A680f74c
        </span>
      </Card>
    </div>
  );
};

export default AboutPage;

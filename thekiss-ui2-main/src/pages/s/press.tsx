/* eslint-disable react/jsx-key */
import PageTitle from "@/components/templates/content/page-title";
import Section from "@/components/templates/content/section";

interface Props {}

const PressPage: React.FC<Props> = () => {
  return (
    <div className=" flex flex-col items-center text-center">
      <PageTitle title="Press" />
      <Section
        contents={[
          "For all press inquiries please contact",
          <a href="mailto:presse@belvedere.at" style={{ color: "white" }}>
            <strong>presse@belvedere.at</strong>
          </a>,
          <a
            href="https://www.belvedere.at/presse#DiversePressemeldungen"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              textDecoration: "underline",
              textAlign: "center",
              justifyContent: "center",
            }}
          >
            <p style={{ marginRight: 8, color: "inherit" }}>
              Download press files
            </p>
            <svg
              viewBox="0 0 512 512"
              width={24}
              height={24}
              xmlns="http://www.w3.org/2000/svg"
            >
              <g data-name="1" id="_1" fill="#D8C432">
                <path d="M354.9,322H299.14a15,15,0,0,1,0-30H354.9a70.13,70.13,0,0,0,0-140.25c-1.89,0-3.9.09-6.14.29a15,15,0,0,1-14.25-7.42,98.17,98.17,0,0,0-181.68,32.6,15,15,0,0,1-15.35,12.47l-1.06,0a51.17,51.17,0,1,0,0,102.34h74.71a15,15,0,0,1,0,30H136.42a81.18,81.18,0,0,1-10.56-161.66,128.17,128.17,0,0,1,229.67-38.59A100.13,100.13,0,0,1,354.9,322Z" />
                <path d="M255.13,425a15,15,0,0,1-10.6-4.4l-48.18-48.17a15,15,0,1,1,21.21-21.22l37.57,37.58,37.58-37.58a15,15,0,0,1,21.21,21.22L265.74,420.6A15,15,0,0,1,255.13,425Z" />
                <path d="M255.13,425a15,15,0,0,1-15-15V245.24a15,15,0,0,1,30,0V410A15,15,0,0,1,255.13,425Z" />
              </g>
            </svg>
          </a>,
        ]}
      />
    </div>
  );
};

export default PressPage;

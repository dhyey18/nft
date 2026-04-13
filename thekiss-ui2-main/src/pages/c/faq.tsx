import FaqList from "@/components/templates/content/faq-list";
import PageTitle from "@/components/templates/content/page-title";
import Spinner from "@/components/ui/spinner";
import useCms from "@/hooks/useCms";

interface Props {}

const FaqPage: React.FC<Props> = () => {
  const { faqData } = useCms();

  if (!faqData?.data) {
    return (
      <div className="flex h-full min-h-[30rem] w-full items-center justify-center">
        <Spinner variant={"primary"} size={"md"} className="" />
      </div>
    );
  }

  const data = faqData.data.attributes;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const elements: any[] = [];
  for (const category of data.categories) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const element: any = {
      title: category.title,
      elements: [],
    };

    for (const section of category.sections) {
      element.elements.push({
        q: section.title,
        a: section.description.map((p, index) => (
          <p key={index}>
            {p.children.map((item, idx) => (
              <span key={idx}>
                {item.type === "text" ? (
                  item.code ? (
                    <span
                      dangerouslySetInnerHTML={{ __html: item.text || "" }}
                    />
                  ) : (
                    item.text
                  )
                ) : item.type === "link" ? (
                  <a href={item.url} target="_blank" rel="noreferrer noopener">
                    {item.children?.[0].text}
                  </a>
                ) : (
                  ""
                )}
              </span>
            ))}
          </p>
        )),
      });
    }
    elements.push(element);
  }
  return (
    <div className="relative mx-auto w-full max-w-3xl ">
      <PageTitle title={data.title || "Frequently Asked Questions"} />
      <FaqList elements={elements} />
    </div>
  );
};

export default FaqPage;

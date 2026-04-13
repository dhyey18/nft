import PageTitle from "@/components/templates/content/page-title";
import Section from "@/components/templates/content/section";
import Spinner from "@/components/ui/spinner";
import sanitizeHtml from "sanitize-html";
import { convert } from "html-to-text";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { http } from "@/services/http";
import Card from "@/components/templates/content/card";
import { formatBlogDate, removeTags } from "@/utils/format";

interface Props {}

export type BlogPost = {
  title: string | undefined;
  link: string | undefined;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  description: any;
  content: string;
  thumbnail: string;
  pubDate: string | undefined;
};
export type FeedItem = {
  title: string;
  pubDate: string;
  link: string;
  guid: string;
  author: string;
  thumbnail: string;
  description: string;
  categories: string[];
  content: string;
};
export type Feed = {
  items: FeedItem[];
};
const BlogPage: React.FC<Props> = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [posts, setPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      setIsLoading(true);
      try {
        const res = await http
          .get<Feed>({
            url: "https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@thekissnft",
            op: { headers: { Accept: "application/rss+xml" } },
          })
          .fetch();

        const parsedBlogs = res.items.map<BlogPost>((item) => {
          const content = item.content || "";
          const text = convert(content, {
            selectors: [{ selector: "img", format: "skip" }],
          });
          const image = content.match(/<img[^>]+src="([^">]+)"/);
          return {
            title: item.title,
            link: item.link,
            description: sanitizeHtml(
              `${removeTags(item.description).slice(0, 250)}...`
            ),
            content: text,
            thumbnail: image ? image[1] : "",
            pubDate: item.pubDate,
          };
        });
        setPosts(parsedBlogs);
      } catch (e) {
        if (typeof (e as Error)?.message === "string")
          toast((e as Error)?.message, {
            type: "error",
          });
        // console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-3xl">
      <PageTitle title="Stay informed with the latest collection news on the kiss NFT" />
      <Section>
        From time to time, we will announce news about the collection on the NFT
        community blog of the Belvedere museum. To stay informed, be sure to
        follow and subscribe on the blog platform Medium to receive the latest
        updates and never miss a beat.
      </Section>
      <div className="flex w-full flex-col items-center space-y-8 overflow-hidden  py-6">
        {isLoading ? (
          <Spinner variant={"primary"} />
        ) : (
          <>
            {posts.map((m) => (
              <Card
                key={m.link}
                date={formatBlogDate(m.pubDate ?? "")}
                title={m.title ?? ""}
                src={m.thumbnail}
                width={"100%"}
                imageAlign="center"
                singleCol
              >
                {m.description}
                <div className="mt-8">
                  <a href={m.link} target="_blank" rel="noreferrer noopener">
                    Read more
                  </a>
                </div>
              </Card>
            ))}
          </>
        )}
      </div>
      <a
        href="https://thekissnft.medium.com/"
        rel="noreferrer noopener"
        target="_blank"
        className="text-xl font-normal underline"
      >
        More...
      </a>
    </div>
  );
};

export default BlogPage;

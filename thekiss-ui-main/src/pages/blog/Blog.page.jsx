import { useEffect, useState } from "react";
import Parser from "rss-parser";
import { fromString } from "html-to-text";
import { Box, CircularProgress, Typography } from "@mui/material";
import { MainLayout } from "../../components/main-layout";
import { FONT_WEIGHT } from "../../theme";
import { PostCard } from "./PostCard";

export const BlogPage = () => {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    const fetchBlogs = async () => {
      setIsLoading(true);
      try {
        const parser = new Parser();
        const feed = await parser.parseURL(
          "https://cors-anywhere.herokuapp.com/https://medium.com/feed/@thekissnft"
        );
        const parsedBlogs = feed.items.map((item) => {
          const content = item["content:encoded"] || item.content || "";
          const text = fromString(content, { ignoreImage: true });
          const image = content.match(/<img[^>]+src="([^">]+)"/);
          return {
            title: item.title,
            link: item.link,
            description: item["content:encodedSnippet"],
            content: text,
            thumbnail: image ? image[1] : null,
            pubDate: item.pubDate,
          };
        });
        setPosts(parsedBlogs);
      } catch (error) {
        // console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  return (
    <MainLayout>
      <Box sx={{ maxWidth: 1200, margin: "0 auto" }}>
        <Typography
          variant="h4"
          sx={{
            fontSize: 38,
            maxWidth: 1000,
            textAlign: "center",
            margin: (theme) => `${theme.spacing(10)} auto ${theme.spacing(5)}`,
            fontWeight: FONT_WEIGHT.REGULAR,
          }}
        >
          STAY INFORMED WITH THE LATEST COLLECTION NEWS ON THE THE KISS NFT
        </Typography>
        <Typography
          variant="body1"
          sx={{
            fontSize: 14,
            maxWidth: 800,
            margin: (theme) => `0 auto ${theme.spacing(20)}`,
            textAlign: "center",
            fontWeight: FONT_WEIGHT.REGULAR,
          }}
        >
          From time to time, we will announce news about the collection on the
          NFT community blog of the Belvedere museum. To stay informed, be sure
          to follow and subscribe on the blog platform Medium to receive the
          latest updates and never miss a beat.
        </Typography>
        {isLoading ? (
          <CircularProgress
            sx={{
              margin: (theme) => `0 auto ${theme.spacing(20)}`,
              display: "block",
            }}
            color="white"
          />
        ) : (
          <>
            {posts?.map((post) => (
              <PostCard
                key={post.link}
                title={post.title}
                description={post.description}
                thumb={post.thumbnail}
                url={post.link}
                date={post.pubDate}
              />
            ))}
            <Box sx={{ textAlign: "center", mt: 5, mb: 10 }}>
              <a
                href="https://thekissnft.medium.com/"
                rel="noreferrer"
                target="_self"
              >
                <Typography variant="gold_bold_18">More...</Typography>
              </a>
            </Box>
          </>
        )}
      </Box>
    </MainLayout>
  );
};

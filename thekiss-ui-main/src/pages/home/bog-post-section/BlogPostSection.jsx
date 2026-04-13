import { Grid, Box, Typography, Button, CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import Parser from "rss-parser";
import { fromString } from "html-to-text";
import { PostCard } from "./PostCard";

export const BlogPostSection = () => {
  // const { posts, isLoading } = useBlogRss();
  // const latestPost = posts?.[0];
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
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
  const latestPost = posts?.[0];
  return (
    <Box
      sx={{ backgroundColor: "#0d0d0d", py: { lg: 8, md: 0, sm: 0, xs: 0 } }}
    >
      <Grid
        container
        sx={{ maxWidth: 1200, margin: "0 auto" }}
        alignItems="top"
      >
        <Grid
          item
          lg={6}
          py={{ md: 3, sm: 3, xs: 3 }}
          px={{ md: 3, lg: 0, xl: 0, sm: 3, xs: 3 }}
          pr={{ lg: 3, xl: 3 }}
        >
          <Typography variant="h6">Follow the Collection</Typography>
          <Typography
            variant="body1"
            sx={{ fontSize: 18, mb: 8, lineHeight: 2, mt: 3 }}
          >
            Stay ahead of the curve and never miss a beat by following the
            Belvedere&apos;s news blog. The Kiss is at the forefront of the NFT
            revolution and news about the collection will announced there.
            Whether you&apos;re a seasoned collector or just starting out, you
            won&apos;t want to miss the latest news and events from the
            Belvedere. Subscribe to our blog today.
          </Typography>
          <Button
            variant="primary"
            href="https://thekissnft.medium.com/"
            rel="noreferrer"
            target="_blank"
          >
            Learn more
          </Button>
        </Grid>
        <Grid
          item
          lg={6}
          md={12}
          sm={12}
          xs={12}
          mt={{ md: 10, sm: 10, xs: 10 }}
        >
          {/* eslint-disable-next-line */}
          {isLoading ? (
            <CircularProgress color="white" />
          ) : latestPost ? (
            <PostCard
              url={latestPost.link}
              title={latestPost.title}
              date={latestPost.pubDate}
              thumb={latestPost.thumbnail}
              desc={latestPost.description}
            />
          ) : null}
        </Grid>
      </Grid>
    </Box>
  );
};

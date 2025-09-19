import RSS from "rss";

import { BLOG_TITLE, BLOG_DESCRIPTION } from "@/utils/constants";
import { getBlogPostList } from "@/helpers/file-helpers";

export async function GET() {
  
  const feed = new RSS({
    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    site_url: "http://localhost:3000",
    feed_url: "http://localhost:3000/api/rss.xml",
  });

  const blogPosts = await getBlogPostList();

  blogPosts.forEach((post) => {
    feed.item({
      title: post.title,
      description: post.abstract,
      date: post.publishedOn,
      url: `http://localhost:3000/${post.slug}`,
    });
  });

  return new Response(feed.xml({ indent: true }), {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}

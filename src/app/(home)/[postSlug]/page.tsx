import React from "react";
import { MDXRemote } from "next-mdx-remote/rsc";

import COMPONENT_MAP from "@/helpers/mdx-components"; 
import { loadBlogPost } from "@/helpers/file-helpers";
import { BLOG_TITLE } from '@/utils/constants'

import BlogHero from "@/components/BlogHero";

import styles from "./post-slug.module.css";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }:  {
  params: Promise<{ postSlug: string }>;
}) {
  const { postSlug } = await params;
  const blogPostData = await loadBlogPost(postSlug);

  if (!blogPostData) {
    return null;
  }

  const { frontmatter } = blogPostData;

  return {
    title: `${frontmatter.title} • ${BLOG_TITLE}`,
    description: frontmatter.abstract,
  };
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ postSlug: string }>;
}) {
  const { postSlug } = await params;
  const blogPostData = await loadBlogPost(postSlug);

  if (!blogPostData) {
    notFound();
  }

  const { frontmatter, content } = blogPostData;

  return (
    <article className={styles.wrapper}>
      <BlogHero
        title={frontmatter.title}
        publishedOn={frontmatter.publishedOn}
      />
      <div className={styles.page}>
        <MDXRemote source={content} components={COMPONENT_MAP} />
      </div>
    </article>
  );
}

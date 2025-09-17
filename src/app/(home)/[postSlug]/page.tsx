import React from 'react'

import { loadBlogPost } from '@/helpers/file-helpers'
import BlogHero from '@/components/BlogHero'

import styles from './post-slug.module.css'

export default async function BlogPost({ params }: { params: Promise<{ postSlug: string }> }) {
  const { postSlug } = await params;
  const blogPostData = await loadBlogPost(postSlug);

  if (!blogPostData) {
    return
  }

  const { frontmatter, content } = blogPostData
  
  return (
    <article className={styles.wrapper}>
      <BlogHero title={frontmatter.title} publishedOn={frontmatter.publishedOn} />
    </article>
  )
}

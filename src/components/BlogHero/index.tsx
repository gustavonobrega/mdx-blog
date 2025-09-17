import React, { type ComponentProps } from 'react'

import styles from './blog-hero.module.css'
import { format } from 'date-fns'

interface BlogHeroProps extends ComponentProps<'header'> {
  title: string
  publishedOn: string
}

export default function BlogHero({ title, publishedOn, ...props }: BlogHeroProps) {
  const humanizedDate = format(
    new Date(publishedOn),
    'MMMM do, yyyy'
  );

  return (
    <header
      className={styles.wrapper}
      {...props}
    >
      <div className={styles.content}>
        <h1>{title}</h1>
        <p>
          Published on{' '}
          <time dateTime={publishedOn}>
            {humanizedDate}
          </time>
        </p>
      </div>
    </header>
  );
}

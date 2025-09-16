import React from "react";
import Link from "next/link";
import { format } from "date-fns";

import Card from "../Card";

import styles from "./blog-summary-card.module.css";

interface BlogSummaryCardProps {
  slug: string;
  title: string;
  abstract: string;
  publishedOn: string;
}

export default function BlogSummaryCard({
  slug,
  title,
  abstract,
  publishedOn,
}: BlogSummaryCardProps) {
  const href = `/${slug}`;
  const humanizedDate = format(new Date(publishedOn), "MMMM do, yyyy");

  return (
    <Card className={styles.wrapper}>
      <Link href={href} className={styles.title}>
        {title}
      </Link>
      <time dateTime={publishedOn}>{humanizedDate}</time>
      <p>
        {abstract}{" "}
        <Link href={href} className={styles.continueReadingLink}>
          Continue reading <span className={styles.arrow}>→</span>
        </Link>
      </p>
    </Card>
  );
}

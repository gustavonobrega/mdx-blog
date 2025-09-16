import BlogSummaryCard from "@/components/BlogSummaryCard";
import styles from "./home.module.css";

const posts = [
  {
    slug: "understanding-the-javascript-modulo-operator",
    title: "Understanding the JavaScript Modulo Operator",
    abstract:
      "One of the most commonly-misunderstood operators is Modulo (%). In this tutorial, we'll unpack exactly what this little bugger does, and learn how it can help us solve practical problems",
    publishedOn: "2025-09-16T12:00:00-0400",
  },
  {
    slug: "understanding-the-javascript-modulo-operator2",
    title: "Understanding the JavaScript Modulo Operator",
    abstract:
      "One of the most commonly-misunderstood operators is Modulo (%). In this tutorial, we'll unpack exactly what this little bugger does, and learn how it can help us solve practical problems",
    publishedOn: "2025-09-16T12:00:00-0400",
  },
];

export default function Home() {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.mainHeading}>Latest Content:</h1>

      {posts.map((post) => (
        <BlogSummaryCard
          key={post.slug}
          slug={post.slug}
          title={post.title}
          abstract={post.abstract}
          publishedOn={post.publishedOn}
        />
      ))}
    </div>
  );
}

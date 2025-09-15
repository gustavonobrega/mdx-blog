import Link from "next/link";
import React from "react";

import Logo from "../Logo";

import styles from "./footer.module.css";

export default function Footer() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.content}>
        <div>
          <Logo />
        </div>
        <nav>
          <h2 className={styles.linkHeading}>Links</h2>
          <ul className={styles.linkList}>
            <li>
              <Link href="/">RSS feed</Link>
            </li>
            <li>
              <Link href="/">Terms of Use</Link>
            </li>
            <li>
              <Link href="/">Privacy Policy</Link>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}

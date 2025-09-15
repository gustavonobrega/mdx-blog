import React, { type ComponentProps } from "react";
import { Rss, Moon, Sun } from "react-feather";

import styles from "./header.module.css";
import VisuallyHidden from "../VisuallyHidden";
import Logo from "../Logo";

interface HeaderProps extends ComponentProps<"header"> {
  initialTheme: "light" | "dark";
  className?: string;
}

export default function Header({
  initialTheme,
  className,
  ...props
}: HeaderProps) {
  return (
    <header className={`${styles.wrapper} ${className}`} {...props}>
      <Logo />

      <div className={styles.actions}>
        <a href="/" className={styles.action}>
          <Rss size="1.5rem" />
          <VisuallyHidden>View RSS feed</VisuallyHidden>
        </a>
        <button className={styles.action}>
          {initialTheme === "light" ? (
            <Sun size="1.5rem" />
          ) : (
            <Moon size="1.5rem" />
          )}
          <VisuallyHidden>Toggle dark / light mode</VisuallyHidden>
        </button>
      </div>
    </header>
  );
}

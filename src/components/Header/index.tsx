'use client';

import React, { useState, type ComponentProps } from "react";
import { Rss, Moon, Sun } from "react-feather";
import Cookie from "js-cookie";

import { COLOR_THEME_COOKIE_NAME, LIGHT_TOKENS, DARK_TOKENS } from '@/utils/constants'
import VisuallyHidden from "../VisuallyHidden";
import Logo from "../Logo";

import styles from "./header.module.css";

interface HeaderProps extends ComponentProps<"header"> {
  initialTheme: "light" | "dark";
  className?: string;
}

export default function Header({
  initialTheme,
  className,
  ...props
}: HeaderProps) {
  const [theme, setTheme] = useState(initialTheme)

   function handleToggleTheme() {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);

    Cookie.set(COLOR_THEME_COOKIE_NAME, newTheme, {
      expires: 1000,
    });

    const newTokens = newTheme === "light" ? LIGHT_TOKENS : DARK_TOKENS;
    const root = document.documentElement;

    root.setAttribute('data-color-theme', newTheme)
    Object.entries(newTokens).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
  }


  return (
    <header className={`${styles.wrapper} ${className}`} {...props}>
      <Logo />

      <div className={styles.actions}>
        <a href="/rss.xml" className={styles.action}>
          <Rss size="1.5rem" />
          <VisuallyHidden>View RSS feed</VisuallyHidden>
        </a>
        <button className={styles.action} onClick={handleToggleTheme}>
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

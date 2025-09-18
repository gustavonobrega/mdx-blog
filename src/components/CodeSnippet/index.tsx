import React from 'react';
import { Code, BrightProps } from 'bright';

import theme from './theme';
import styles from './code-snippet.module.css';

export default function CodeSnippet(props: BrightProps) {
  return (
    <Code
      {...props}
      theme={theme}
      className={styles.wrapper}
    />
  );
}

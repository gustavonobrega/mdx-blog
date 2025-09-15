import React from 'react';
import Link from 'next/link';

import { BLOG_TITLE } from '@/utils/constants';

import styles from './logo.module.css';

function Logo() {
  return (
    <Link
      href="/"
      className={styles.wrapper}
    >
      {BLOG_TITLE}
    </Link>
  );
}

export default Logo;

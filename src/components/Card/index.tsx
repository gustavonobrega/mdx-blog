import React, { type ComponentProps, type ReactNode } from 'react';

import styles from './card.module.css';

interface CardProps extends ComponentProps<'div'> {
  className: string
  children: ReactNode
}

export default function Card({ children, className, ...props }: CardProps) {
  return (
    <div className={`${styles.wrapper} ${className}`} {...props}> 
      {children}
    </div>
  );
}


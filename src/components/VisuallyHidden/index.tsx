import React, { type ComponentProps, type ReactNode } from "react";

import styles from "./visually-hidden.module.css";

interface VisuallyHiddenProps extends ComponentProps<"span"> {
  children: ReactNode;
  className?: string;
}

function VisuallyHidden({
  className,
  children,
  ...props
}: VisuallyHiddenProps) {
  return (
    <span className={`${styles.wrapper} ${className}`} {...props}>
      {children}
    </span>
  );
}

export default VisuallyHidden;

import React, { type ComponentProps } from 'react';

import styles from './slider.module.css';

interface SliderProps extends ComponentProps<'input'> {
  className: string
}

function Slider({ className ,...props }: SliderProps) {
  return (
    <input
      type="range"
      className={`${styles.slider} ${className}`}
      {...props}
    />
  );
}

export default Slider;

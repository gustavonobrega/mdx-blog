import { useId, type ComponentProps } from 'react';

import Slider from '@/components/Slider';
import styles from './slider-control.module.css';

interface SliderControlProps extends ComponentProps<'input'> {
  label: string
  value: number
  className: string
}

export default function SliderControl({ label, value, className, ...props }: SliderControlProps) {
  const id = useId();

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
        <span className={styles.value}>{value}</span>
      </div>
      <Slider  className={className} value={value} id={id} {...props} />
    </div>
  );
}



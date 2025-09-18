"use client";

import { useEffect, useId, useState } from "react";
import { motion } from "motion/react";
import { Play, Pause, RotateCcw } from "react-feather";

import Card from "@/components/Card";
import VisuallyHidden from "@/components/VisuallyHidden";

import styles from "./circular-colors-demo.module.css";

const COLORS = [
  { label: "red", value: "hsl(348deg 100% 60%)" },
  { label: "yellow", value: "hsl(50deg 100% 55%)" },
  { label: "blue", value: "hsl(235deg 100% 65%)" },
];

export default function CircularColorsDemo() {
  const id = useId();

  const [timerStatus, setTimerStatus] = useState<"idle" | "playing">("idle");
  const [timeElapsed, setTimeElapsed] = useState(0);

  const selectedColor = COLORS[timeElapsed % COLORS.length];

  useEffect(() => {
    if (timerStatus !== "playing") {
      return;
    }

    const intervalId = setInterval(() => {
      setTimeElapsed((currentValue) => currentValue + 1);
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, [timerStatus]);

  function handleTimerStatusClick(status: "idle" | "playing" | "reset") {
    if (status === "reset") {
      setTimerStatus("idle");
      setTimeElapsed(0);
    }

    setTimerStatus((prevState) => (status !== "reset" ? status : prevState));
  }

  return (
    <Card className={styles.wrapper}>
      <ul className={styles.colorsWrapper}>
        {COLORS.map((color, index) => {
          const isSelected = color.value === selectedColor.value;

          return (
            <li className={styles.color} key={index}>
              {isSelected && (
                <motion.div
                  layoutId={`${id}-selected-color-outline`}
                  className={styles.selectedColorOutline}
                />
              )}
              <div
                className={
                  isSelected
                    ? `${styles.colorBox} ${styles.selectedColorBox}`
                    : `${styles.colorBox}`
                }
                style={{
                  backgroundColor: color.value,
                }}
              >
                <VisuallyHidden>{color.label}</VisuallyHidden>
              </div>
            </li>
          );
        })}
      </ul>

      <div className={styles.timeWrapper}>
        <dl className={styles.timeDisplay}>
          <dt>Time Elapsed</dt>
          <dd>{timeElapsed}</dd>
        </dl>
        <div className={styles.actions}>
          <button
            onClick={() =>
              handleTimerStatusClick(
                timerStatus === "playing" ? "idle" : "playing"
              )
            }
          >
            {timerStatus === "playing" ? <Pause /> : <Play />}
            <VisuallyHidden>
              {timerStatus === "playing" ? "Pause" : "Play"}
            </VisuallyHidden>
          </button>
          <button onClick={() => handleTimerStatusClick("reset")}>
            <RotateCcw />
            <VisuallyHidden>Reset</VisuallyHidden>
          </button>
        </div>
      </div>
    </Card>
  );
}

"use client";

import { useId, useState } from "react";
import { LayoutGroup, motion } from "motion/react";

import { range } from "@/utils/range";
import Card from "@/components/Card";
import SliderControl from "@/components/SliderControl";

import Equation from "./Equation";
import styles from "./division-groups-demo.module.css";

interface DivisionGroupsDemoProps {
  numOfItems?: number;
  initialNumOfGroups?: number;
  includeRemainderArea?: boolean;
}

export default function DivisionGroupsDemo({
  numOfItems = 12,
  initialNumOfGroups = 1,
  includeRemainderArea,
}: DivisionGroupsDemoProps) {
  const [numOfGroups, setNumOfGroups] = useState(initialNumOfGroups);
  const id = useId();

  const numOfItemsPerGroup = Math.floor(numOfItems / numOfGroups);

  const totalNumInGroups = numOfGroups * numOfItemsPerGroup;

  const remainder = includeRemainderArea ? numOfItems % numOfGroups : null;

  const gridStructure =
    numOfGroups < 4
      ? {
          gridTemplateColumns: `repeat(${numOfGroups}, 1fr)`,
        }
      : {
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "1fr 1fr",
        };

  return (
    <LayoutGroup>
      <Card className={styles.wrapper}>
        <header className={styles.header}>
          <SliderControl
            label="Number of Groups"
            className={styles.sliderControl}
            step={1}
            min={1}
            max={4}
            value={numOfGroups}
            onChange={(ev) => setNumOfGroups(Number(ev.target.value))}
          />
        </header>

        <div className={styles.demoWrapper}>
          <div className={styles.demoArea} style={gridStructure}>
            {range(numOfGroups).map((groupIndex) => (
              <div key={groupIndex} className={styles.group}>
                {range(numOfItemsPerGroup).map((index) => {
                  const totalInPreviousGroups = groupIndex * numOfItemsPerGroup;
                  const layoutId = `${id}-${index + totalInPreviousGroups}`;

                  return (
                    <motion.div
                      layoutId={layoutId}
                      key={layoutId}
                      className={styles.item}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {includeRemainderArea && (
          <div className={styles.remainderArea}>
            <p className={styles.remainderHeading}>Remainder Area</p>

            {range(totalNumInGroups, numOfItems)
              .reverse()
              .map((index) => {
                const layoutId = `${id}-${index}`;

                return (
                  <motion.div
                    layoutId={layoutId}
                    key={layoutId}
                    className={styles.item}
                  />
                );
              })}
          </div>
        )}

        <Equation
          dividend={numOfItems}
          divisor={numOfGroups}
          remainder={remainder}
        />
      </Card>
    </LayoutGroup>
  );
}

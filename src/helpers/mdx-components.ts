import dynamic from "next/dynamic";
import CodeSnippet from "@/components/CodeSnippet";

const DivisionGroupsDemo = dynamic(
  () => import("@/components/DivisionGroupsDemo")
);
const CircularColorsDemo = dynamic(
  () => import("@/components/CircularColorsDemo")
);

const COMPONENT_MAP = {
  pre: CodeSnippet,
  DivisionGroupsDemo,
  CircularColorsDemo,
};

export default COMPONENT_MAP;

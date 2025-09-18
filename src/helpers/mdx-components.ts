import dynamic from "next/dynamic";

const DivisionGroupsDemo = dynamic(() =>
  import("@/components/DivisionGroupsDemo")
);
const CircularColorsDemo = dynamic(() =>
  import('@/components/CircularColorsDemo')
);

const COMPONENT_MAP = {
   DivisionGroupsDemo, CircularColorsDemo
}

export default COMPONENT_MAP
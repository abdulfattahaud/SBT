import SplitType, { TargetElement, TypesList } from "split-type";

const split = (item: TargetElement, splitType: TypesList, lineClass?: string): SplitType => {
  const split = new SplitType(item, {
    split: splitType,
    lineClass: `line ${lineClass}`,
    wordClass: "word opacity-0",
  });

  return split;
};

export { split };

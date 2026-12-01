import {
  splitRangeIntoTwoPartsIfItIsCircular,
  getSequenceWithinRange,
  getRangeLength,
  invertRange,
  isPositionWithinRange
} from "@opencloning/tg-oss-range-utils";

export default function adjustBpsToReplaceOrInsert(
  bpString,
  insertString = "",
  caretPositionOrRange
) {
  let stringToReturn = bpString;

  if (caretPositionOrRange && caretPositionOrRange.start > -1) {
    if (
      getRangeLength(caretPositionOrRange, bpString.length) === bpString.length
    ) {
      return insertString;
    }
    const ranges = splitRangeIntoTwoPartsIfItIsCircular(
      invertRange(caretPositionOrRange, bpString.length)
    );
    stringToReturn = "";
    ranges.forEach((range, index) => {
      stringToReturn += getSequenceWithinRange(range, bpString);
      if (ranges.length === 1) {
        if (isPositionWithinRange(0, range, bpString.length, true, true)) {
          stringToReturn = stringToReturn + insertString;
        } else {
          stringToReturn = insertString + stringToReturn;
        }
      } else {
        if (index === 0) stringToReturn += insertString;
      }
    });
  } else {
    //caretPosition Passed
    stringToReturn =
      bpString.slice(0, caretPositionOrRange) +
      insertString +
      bpString.slice(caretPositionOrRange);
  }
  return stringToReturn;
}

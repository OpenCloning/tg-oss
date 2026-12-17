// will help tooltip to not get smushed (Popper v2 modifiers, as Blueprint's Popover takes them)
const popoverOverflowModifiers = {
  preventOverflow: { options: { rootBoundary: "viewport" } },
  hide: {
    enabled: false
  },
  flip: {
    options: { rootBoundary: "viewport" }
  }
};
export default popoverOverflowModifiers;

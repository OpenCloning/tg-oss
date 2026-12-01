// true if all characters of `needle` appear in `haystack`, in order
// (same as the fuzzysearch package)
export default function fuzzysearch(needle, haystack) {
  const tlen = haystack.length;
  const qlen = needle.length;
  if (qlen > tlen) return false;
  if (qlen === tlen) return needle === haystack;
  let j = 0;
  outer: for (let i = 0; i < qlen; i++) {
    const nch = needle.charCodeAt(i);
    while (j < tlen) {
      if (haystack.charCodeAt(j++) === nch) continue outer;
    }
    return false;
  }
  return true;
}

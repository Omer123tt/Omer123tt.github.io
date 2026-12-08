/** Make the page behind an overlay unreachable by keyboard and screen readers.
 *  Pass the parts to keep live (e.g. the header that holds the mobile menu). */
export function setPageInert(on: boolean, keep: string[] = []) {
  for (const sel of ["body > #root > header", "#main", "body > #root > footer", "#back-to-top"]) {
    if (keep.includes(sel)) continue;
    document.querySelectorAll<HTMLElement>(sel).forEach((el) => (el.inert = on));
  }
}

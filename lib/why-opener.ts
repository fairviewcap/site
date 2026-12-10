/** Header height: the nav reads what sits under this band. */
const NAV_BAND = 72;

/**
 * True once the founder's letter (paper) has slid up under the nav on Why
 * Fairview. Everything after the letter is paper too, so the nav stays dark
 * from here down.
 */
export function whyPaperUnderNav() {
  const letter = document.querySelector(".fv-why-cine__letter");
  return (
    letter instanceof HTMLElement &&
    letter.getBoundingClientRect().top <= NAV_BAND
  );
}

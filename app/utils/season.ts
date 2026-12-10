/**
 * Visitor preferences that have to apply before the first paint: the Christmas theme and reduced motion.
 *
 * The Christmas theme sets `data-season="christmas"` on <html>, which the `christmas:` Tailwind variant
 * in main.css keys off. While `CHRISTMAS_FORCED` is true it is on for everyone, whatever the date; set it
 * to false and it follows the calendar again, from 19 December to 6 January (Epiphany) included, in
 * Italian time.
 *
 * Reduced motion sets `data-motion="reduce"` on <html>. main.css treats it like the system setting, so
 * `motion-safe:` utilities and every animation stop.
 *
 * A choice made in the site menu (app/components/SiteMenu.vue) is kept in localStorage and beats the
 * default. `?season=christmas` and `?season=off` beat both, for previews.
 *
 * Pages are prerendered, so the build says nothing about the visitor: this runs in the browser, inlined
 * in <head> (see app.vue). Vue never renders the attributes, so server and client markup stay identical
 * and nothing can mismatch on hydration. It is a plain string on purpose: the server build rewrites
 * browser globals such as `document` to `undefined`, so serializing a bundled function would break it.
 */
export const CHRISTMAS_FORCED = true;

export const SEASON_STORAGE_KEY = "redstar:season";
export const MOTION_STORAGE_KEY = "redstar:motion";

export const SEASON_SCRIPT = `(() => {
  const root = document.documentElement;
  let season = null;
  let motion = null;
  try {
    season = localStorage.getItem("${SEASON_STORAGE_KEY}");
    motion = localStorage.getItem("${MOTION_STORAGE_KEY}");
  } catch {}
  const override = new URLSearchParams(location.search).get("season");
  const choice = override === "christmas" || override === "off" ? override : season;
  let festive = choice === "christmas" || (choice !== "off" && ${CHRISTMAS_FORCED});
  if (!choice && !festive) {
    try {
      const parts = new Intl.DateTimeFormat("en", { timeZone: "Europe/Rome", month: "numeric", day: "numeric" }).formatToParts(new Date());
      const month = Number(parts.find(part => part.type === "month").value);
      const day = Number(parts.find(part => part.type === "day").value);
      festive = (month === 12 && day >= 19) || (month === 1 && day <= 6);
    } catch {}
  }
  if (festive) root.dataset.season = "christmas";
  if (motion === "reduce") root.dataset.motion = "reduce";
})();`;

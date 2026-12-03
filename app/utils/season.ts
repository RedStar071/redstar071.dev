/**
 * Turns the Christmas theme on from 19 December to 6 January (Epiphany) included, every year,
 * counting days in Italian time. It sets `data-season="christmas"` on <html>, which the
 * `christmas:` Tailwind variant in main.css keys off.
 *
 * Pages are prerendered, so the build date says nothing about the visitor's date: this runs in
 * the browser, inlined in <head> (see app.vue), before the first paint. Vue never renders the
 * attribute, so server and client markup stay identical and nothing can mismatch on hydration.
 *
 * `?season=christmas` forces the theme on and `?season=off` forces it off, for previews.
 *
 * It is a plain string on purpose: the server build rewrites browser globals such as `document`
 * to `undefined`, so serializing a bundled function would break it.
 */
export const SEASON_SCRIPT = `(() => {
  const override = new URLSearchParams(location.search).get("season");
  let festive = override === "christmas";
  if (!override) {
    try {
      const parts = new Intl.DateTimeFormat("en", { timeZone: "Europe/Rome", month: "numeric", day: "numeric" }).formatToParts(new Date());
      const month = Number(parts.find(part => part.type === "month").value);
      const day = Number(parts.find(part => part.type === "day").value);
      festive = (month === 12 && day >= 19) || (month === 1 && day <= 6);
    } catch {}
  }
  if (festive) document.documentElement.dataset.season = "christmas";
})();`;

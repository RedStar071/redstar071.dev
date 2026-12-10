/**
 * The site menu's switches. The script in app/utils/season.ts already applied the stored choices to
 * <html> before the first paint, so <html> is the source of truth: these refs read it in the browser,
 * and writing them updates both <html> and localStorage.
 *
 * Not `useState`: component setup also runs on the server, where the choices are unknown, and a state
 * created there would ship `false` to the browser. Render anything that reads these in <ClientOnly>.
 */
const christmas = ref(false);
const reduceMotion = ref(false);
let synced = false;

export function useSitePreferences() {
  if (import.meta.client && !synced) {
    synced = true;
    christmas.value = document.documentElement.dataset.season === "christmas";
    reduceMotion.value = document.documentElement.dataset.motion === "reduce";
  }

  const systemMotion = usePreferredReducedMotion();

  // The system setting always wins: the menu can add reduced motion, never take it away.
  const systemReducesMotion = computed(() => systemMotion.value === "reduce");
  const motionReduced = computed(() => reduceMotion.value || systemReducesMotion.value);

  function setChristmas(value: boolean) {
    christmas.value = value;
    toggleAttribute("data-season", value ? "christmas" : null);
    store(SEASON_STORAGE_KEY, value ? "christmas" : "off");
  }

  function setReduceMotion(value: boolean) {
    reduceMotion.value = value;
    toggleAttribute("data-motion", value ? "reduce" : null);
    store(MOTION_STORAGE_KEY, value ? "reduce" : null);
  }

  return {
    christmas: readonly(christmas),
    reduceMotion: readonly(reduceMotion),
    systemReducesMotion,
    motionReduced,
    setChristmas,
    setReduceMotion
  };
}

function toggleAttribute(name: string, value: string | null) {
  if (value === null) {
    document.documentElement.removeAttribute(name);
  } else {
    document.documentElement.setAttribute(name, value);
  }
}

function store(key: string, value: string | null) {
  try {
    if (value === null) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, value);
    }
  } catch {
    // Private windows and blocked storage: the choice still applies until the page reloads.
  }
}

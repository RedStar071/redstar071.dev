<template>
  <ClientOnly>
    <UDropdownMenu
      :items="items"
      :content="{ align: 'end', collisionPadding: 12 }"
      :ui="{ content: 'w-52' }"
    >
      <UButton
        icon="i-material-symbols-tune-rounded"
        color="neutral"
        variant="ghost"
        aria-label="Site settings"
        class="data-[state=open]:bg-elevated"
      />
    </UDropdownMenu>
    <template #fallback>
      <div class="size-9"></div>
    </template>
  </ClientOnly>
</template>

<script setup lang="ts">
import type { DropdownMenuItem } from "@nuxt/ui";

const { christmas, motionReduced, systemReducesMotion, setChristmas, setReduceMotion } = useSitePreferences();

// Selecting a switch keeps the menu open, so both can be flipped in one go.
function keepOpen(event: Event) {
  event.preventDefault();
}

const items = computed<DropdownMenuItem[][]>(() => [
  [
    {
      type: "label",
      label: "site settings"
    }
  ],
  [
    {
      type: "checkbox",
      label: "christmas theme",
      icon: "i-lucide-snowflake",
      checked: christmas.value,
      onSelect: keepOpen,
      onUpdateChecked: setChristmas
    },
    {
      type: "checkbox",
      label: systemReducesMotion.value ? "reduce motion (system)" : "reduce motion",
      icon: "i-lucide-circle-pause",
      checked: motionReduced.value,
      disabled: systemReducesMotion.value,
      onSelect: keepOpen,
      onUpdateChecked: setReduceMotion
    }
  ]
]);
</script>

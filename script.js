"use strict";

/* =========================================================
   Disney+ Homepage — vanilla JS interactions
   ========================================================= */

/**
 * Generic tab-switcher: toggles `.is-active` on triggers and
 * shows/hides matching panels via [hidden] + data attributes.
 */
function initTabs({ triggerSelector, groupSelector, panelSelector, dataKey }) {
  const triggers = document.querySelectorAll(triggerSelector);

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const group = trigger.closest(groupSelector) || document;
      const targetKey = trigger.dataset[dataKey];

      group.querySelectorAll(triggerSelector).forEach((t) => {
        const isActive = t === trigger;
        t.classList.toggle("is-active", isActive);
        t.setAttribute("aria-selected", String(isActive));
      });

      document.querySelectorAll(panelSelector).forEach((panel) => {
        panel.hidden = panel.dataset.panel !== targetKey;
      });
    });
  });
}

/**
 * Accordion: only one FAQ item open at a time, fully keyboard accessible
 * via native <button> + aria-expanded.
 */
function initAccordion() {
  const triggers = document.querySelectorAll(".accordion-trigger");

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const panel = document.getElementById(trigger.getAttribute("aria-controls"));
      const isOpen = trigger.getAttribute("aria-expanded") === "true";

      // Close all other panels (single-open accordion)
      triggers.forEach((t) => {
        if (t !== trigger) {
          t.setAttribute("aria-expanded", "false");
          document.getElementById(t.getAttribute("aria-controls")).hidden = true;
        }
      });

      trigger.setAttribute("aria-expanded", String(!isOpen));
      panel.hidden = isOpen;
    });
  });
}

/**
 * Pricing plan group toggle (Disney Bundle / Disney+).
 * Purely presentational for now — swap the pricing data source here
 * if standalone vs. bundle plans ever need different content.
 */
function initPlanGroupToggle() {
  const pills = document.querySelectorAll(".pill-toggle .pill");

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      pills.forEach((p) => {
        const isActive = p === pill;
        p.classList.toggle("is-active", isActive);
        p.setAttribute("aria-selected", String(isActive));
      });
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initTabs({
    triggerSelector: ".tab",
    groupSelector: ".tabs",
    panelSelector: ".content-grid",
    dataKey: "tab",
  });

  initAccordion();
  initPlanGroupToggle();
});

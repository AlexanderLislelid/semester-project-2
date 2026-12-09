/**
 * Initializes tab navigation by attaching click listeners to all .tab-btn elements.
 * Clicking a tab hides all .tab-content panels and shows the one whose id matches
 * the clicked tab's data-tab attribute.
 */
export function showTabs() {
  const tabs = document.querySelectorAll(".tab-btn");
  const content = document.querySelectorAll(".tab-content");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("border-b-2", "border-primary"));
      content.forEach((c) => c.classList.add("hidden"));

      tab.classList.add("border-b-2", "border-primary");
      document.getElementById(tab.dataset.tab).classList.remove("hidden");
    });
  });
}

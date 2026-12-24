// Works と Activities の絞り込み。[data-kind] を持つ要素を出し分け、空になった [data-issy-group] は隠す。
document.querySelectorAll("[data-issy-filter]").forEach((bar) => {
  const buttons = bar.querySelectorAll("button");
  bar.hidden = false;
  bar.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const key = button.dataset.key;
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    document.querySelectorAll("[data-kind]").forEach((el) => {
      el.hidden = key !== "" && el.dataset.kind !== key;
    });
    document.querySelectorAll("[data-issy-group]").forEach((group) => {
      group.hidden = !group.querySelector("[data-kind]:not([hidden])");
    });
  });
});

const caseNav = document.querySelector(".case-nav");
const caseTabs = Array.from(caseNav.querySelectorAll('[role="tab"]'));
const casePanels = caseTabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));

function selectCase(index) {
  caseTabs.forEach((tab, tabIndex) => {
    const selected = index === tabIndex;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    casePanels[tabIndex].hidden = !selected;
  });
}

casePanels.forEach((panel, index) => {
  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-labelledby", caseTabs[index].id);
  panel.tabIndex = 0;
});

caseTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectCase(index));
  tab.addEventListener("keydown", (event) => {
    const positions = {
      ArrowLeft: (index - 1 + caseTabs.length) % caseTabs.length,
      ArrowRight: (index + 1) % caseTabs.length,
      Home: 0,
      End: caseTabs.length - 1,
    };
    const nextIndex = positions[event.key];
    if (typeof nextIndex !== "number") return;

    event.preventDefault();
    selectCase(nextIndex);
    caseTabs[nextIndex].focus();
  });
});

function showLinkedCase() {
  const linkedIndex = casePanels.findIndex((panel) => `#${panel.id}` === window.location.hash);
  if (linkedIndex !== -1) selectCase(linkedIndex);
}

selectCase(0);
showLinkedCase();
caseNav.hidden = false;
window.addEventListener("hashchange", showLinkedCase);
document.querySelector("[data-open-case]").addEventListener("click", () => selectCase(0));

const builder = document.getElementById("dot-builder");
const builderResult = document.getElementById("builder-result");
const instructions = document.getElementById("dot-instructions");

builder.hidden = false;
builder.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = new FormData(builder);

  instructions.value = [
    `I teach grade ${fields.get("grade").trim()} ${fields.get("subject").trim()} in ${fields.get("minutes")}-minute classes.`,
    `First job: ${fields.get("job")}. Ask for my approved materials and constraints before drafting.`,
    "Use only approved materials and anonymous or authorized data. Flag anything I need to verify. Ask me to review the first draft before planning recurring work, sending anything, or using a lab protocol.",
  ].join("\n\n");
  builderResult.hidden = false;
  instructions.focus();
});

builder.addEventListener("input", () => {
  builderResult.hidden = true;
  instructions.value = "";
});

const status = document.getElementById("copy-status");
const manualCopy = document.getElementById("manual-copy");
const manualText = document.getElementById("manual-copy-text");
let statusTimer;

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = "Copied.";
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => { status.textContent = ""; }, 2500);
  } catch {
    manualText.value = text;
    manualCopy.showModal();
    manualText.select();
  }
}

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.hidden = false;
  button.addEventListener("click", () => {
    const source = document.getElementById(button.dataset.copy);
    const text = source instanceof HTMLTemplateElement ? source.content.textContent.trim() : source.value;
    if (text) void copyText(text);
  });
});

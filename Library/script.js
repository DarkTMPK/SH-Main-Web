document.addEventListener("DOMContentLoaded", () => {

  const acc = document.querySelectorAll(".accordion");
  const panels = document.querySelectorAll(".panel");

  const STORAGE_KEY = "spearhead_accordion_state";

  // Load saved state
  let savedState = JSON.parse(localStorage.getItem(STORAGE_KEY));

  // If nothing saved → open everything by default
  if (!savedState) {
    savedState = {};
    acc.forEach((btn, index) => {
      savedState[index] = true; // open by default
    });
  }

  function applyState() {
    acc.forEach((button, index) => {
      const panel = button.nextElementSibling;
      const isOpen = savedState[index];

      if (isOpen) {
        panel.style.maxHeight = panel.scrollHeight + "px";
        button.classList.add("active");
      } else {
        panel.style.maxHeight = null;
        button.classList.remove("active");
      }
    });
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedState));
  }

  // Individual toggle
  acc.forEach((button, index) => {
    button.addEventListener("click", function () {
      const panel = this.nextElementSibling;

      const isOpen = panel.style.maxHeight;

      if (isOpen) {
        panel.style.maxHeight = null;
        this.classList.remove("active");
        savedState[index] = false;
      } else {
        panel.style.maxHeight = panel.scrollHeight + "px";
        this.classList.add("active");
        savedState[index] = true;
      }

      saveState();
    });
  });

  // Expand all
  const expandAllBtn = document.getElementById("expandAll");
  const collapseAllBtn = document.getElementById("collapseAll");

  expandAllBtn.addEventListener("click", () => {
    acc.forEach((button, index) => {
      const panel = button.nextElementSibling;
      panel.style.maxHeight = panel.scrollHeight + "px";
      button.classList.add("active");
      savedState[index] = true;
    });
    saveState();
  });

  // Collapse all
  collapseAllBtn.addEventListener("click", () => {
    acc.forEach((button, index) => {
      const panel = button.nextElementSibling;
      panel.style.maxHeight = null;
      button.classList.remove("active");
      savedState[index] = false;
    });
    saveState();
  });

  // Apply saved state on load
  applyState();

});
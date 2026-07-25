/* =========================================================
   Ledger — Discount Calculator
   - Theme engine (presets + custom colors, persisted locally)
   - Live receipt preview
   - Calls the Java/Spring Boot backend to calculate discounts
   ========================================================= */

// Change this if your backend runs on a different host/port.
// Must match app.cors.allowed-origins in application.properties
// for whatever origin this page is served from.
const API_BASE_URL = "http://localhost:8080/api/discount";

const THEME_STORAGE_KEY = "ledger.theme";
const HISTORY_STORAGE_KEY = "ledger.history";

const THEME_KEYS = ["bg", "surface", "ink", "muted", "primary", "accent", "line"];

const PRESETS = [
  {
    id: "ledger",
    name: "Ledger",
    colors: { bg: "#EAE6D9", surface: "#FFFDF9", ink: "#20263A", muted: "#8B8577", primary: "#1F6F63", accent: "#B33A1E", line: "#CFC7B0" }
  },
  {
    id: "midnight",
    name: "Midnight",
    colors: { bg: "#161A24", surface: "#1F2430", ink: "#EDEEF2", muted: "#9199A8", primary: "#4FB6A8", accent: "#E0794F", line: "#333A48" }
  },
  {
    id: "meadow",
    name: "Meadow",
    colors: { bg: "#EEF3E7", surface: "#FBFDF8", ink: "#243021", muted: "#788A6E", primary: "#3F7D3B", accent: "#C97A2B", line: "#D3E0C7" }
  },
  {
    id: "blush",
    name: "Blush",
    colors: { bg: "#F6E9EA", surface: "#FFF9F9", ink: "#3B2426", muted: "#9C7A7C", primary: "#B4536C", accent: "#3E7C7B", line: "#EAD0D2" }
  }
];

/* ---------------- Theme engine ---------------- */

function applyTheme(colors) {
  const root = document.documentElement;
  THEME_KEYS.forEach((key) => {
    if (colors[key]) root.style.setProperty(`--${key}`, colors[key]);
  });
  const preview = document.getElementById("swatch-preview");
  if (preview) preview.style.background = colors.primary || "";
}

function loadSavedTheme() {
  try {
    const raw = localStorage.getItem(THEME_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveTheme(colors) {
  localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(colors));
}

function currentThemeColors() {
  const style = getComputedStyle(document.documentElement);
  const colors = {};
  THEME_KEYS.forEach((key) => {
    colors[key] = style.getPropertyValue(`--${key}`).trim();
  });
  return colors;
}

function initTheme() {
  const saved = loadSavedTheme();
  if (saved) applyTheme(saved);
  else applyTheme(PRESETS[0].colors);
}

/* ---------------- Theme drawer UI ---------------- */

function buildPresetGrid() {
  const grid = document.getElementById("preset-grid");
  if (!grid) return;
  grid.innerHTML = "";

  PRESETS.forEach((preset) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "preset-card";
    card.setAttribute("data-preset", preset.id);

    const swatches = document.createElement("div");
    swatches.className = "preset-swatches";
    ["bg", "primary", "accent"].forEach((key) => {
      const dot = document.createElement("span");
      dot.style.background = preset.colors[key];
      swatches.appendChild(dot);
    });

    const label = document.createElement("div");
    label.className = "preset-name";
    label.textContent = preset.name;

    card.appendChild(swatches);
    card.appendChild(label);
    card.addEventListener("click", () => {
      applyTheme(preset.colors);
      saveTheme(preset.colors);
      buildColorFields();
    });

    grid.appendChild(card);
  });
}

function buildColorFields() {
  const wrap = document.getElementById("color-fields");
  if (!wrap) return;
  wrap.innerHTML = "";

  const labels = {
    bg: "Background", surface: "Surface", ink: "Text",
    muted: "Muted text", primary: "Primary", accent: "Accent", line: "Lines"
  };
  const colors = currentThemeColors();

  Object.keys(labels).forEach((key) => {
    const row = document.createElement("label");
    row.className = "color-field";

    const span = document.createElement("span");
    span.textContent = labels[key];

    const input = document.createElement("input");
    input.type = "color";
    input.value = toHex(colors[key]) || "#000000";
    input.addEventListener("input", () => {
      const updated = currentThemeColors();
      updated[key] = input.value;
      applyTheme(updated);
      saveTheme(updated);
    });

    row.appendChild(span);
    row.appendChild(input);
    wrap.appendChild(row);
  });
}

function toHex(color) {
  if (!color) return null;
  if (color.startsWith("#")) return color;
  const ctx = document.createElement("canvas").getContext("2d");
  ctx.fillStyle = color;
  return ctx.fillStyle;
}

function initDrawer() {
  const drawer = document.getElementById("theme-drawer");
  const overlay = document.getElementById("drawer-overlay");
  const toggle = document.getElementById("theme-toggle");
  const closeBtn = document.getElementById("drawer-close");
  const resetBtn = document.getElementById("reset-theme");

  function open() {
    drawer.hidden = false;
    overlay.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
  }
  function close() {
    drawer.hidden = true;
    overlay.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", open);
  closeBtn.addEventListener("click", close);
  overlay.addEventListener("click", close);
  resetBtn.addEventListener("click", () => {
    applyTheme(PRESETS[0].colors);
    saveTheme(PRESETS[0].colors);
    buildColorFields();
  });

  buildPresetGrid();
  buildColorFields();
}

/* ---------------- Calculator ---------------- */

function initCalculator() {
  const form = document.getElementById("discount-form");
  if (!form) return;

  const priceInput = document.getElementById("price");
  const valueInput = document.getElementById("discount-value");
  const valueLabel = document.getElementById("discount-value-label");
  const valueSymbol = document.getElementById("discount-value-symbol");
  const pills = document.querySelectorAll(".pill");
  const status = document.getElementById("form-status");

  let discountType = "PERCENT";

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      pills.forEach((p) => {
        p.classList.remove("is-active");
        p.setAttribute("aria-checked", "false");
      });
      pill.classList.add("is-active");
      pill.setAttribute("aria-checked", "true");
      discountType = pill.getAttribute("data-type");

      if (discountType === "PERCENT") {
        valueLabel.textContent = "Discount percent";
        valueSymbol.textContent = "%";
      } else {
        valueLabel.textContent = "Discount amount";
        valueSymbol.textContent = "$";
      }
      updateReceiptLabel();
    });
  });

  function updateReceiptLabel() {
    const value = parseFloat(valueInput.value) || 0;
    const label = document.getElementById("r-discount-label");
    label.textContent = discountType === "PERCENT"
      ? `Discount (${value}%)`
      : `Discount (flat)`;
  }

  [priceInput, valueInput].forEach((el) => {
    el.addEventListener("input", updateReceiptLabel);
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "";

    const price = parseFloat(priceInput.value);
    const discountValue = parseFloat(valueInput.value);

    if (isNaN(price) || price < 0) {
      status.textContent = "Enter a valid item price.";
      return;
    }
    if (isNaN(discountValue) || discountValue < 0) {
      status.textContent = "Enter a valid discount value.";
      return;
    }

    status.textContent = "Calculating…";

    try {
      const response = await fetch(`${API_BASE_URL}/calculate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ price, discountType, discountValue })
      });

      const data = await response.json();

      if (!response.ok) {
        status.textContent = data.message || "Couldn't calculate that discount.";
        return;
      }

      renderReceipt(data);
      saveHistoryEntry(data);
      status.textContent = "";
    } catch (err) {
      status.textContent = "Couldn't reach the backend. Is it running on port 8080?";
    }
  });
}

function renderReceipt(data) {
  document.getElementById("r-original").textContent = formatMoney(data.originalPrice);
  document.getElementById("r-discount").textContent = `−${formatMoney(data.amountSaved)}`;
  document.getElementById("r-final").textContent = formatMoney(data.finalPrice);

  const label = document.getElementById("r-discount-label");
  label.textContent = data.discountType === "PERCENT"
    ? `Discount (${data.discountValue}%)`
    : `Discount (flat)`;

  const badge = document.getElementById("r-badge");
  const badgeText = document.getElementById("r-badge-text");
  if (data.amountSaved > 0) {
    badgeText.textContent = `SAVED ${formatMoney(data.amountSaved)}`;
    badge.hidden = false;
  } else {
    badge.hidden = true;
  }
}

function formatMoney(value) {
  const num = Number(value) || 0;
  return `$${num.toFixed(2)}`;
}

/* ---------------- History (localStorage) ---------------- */

function saveHistoryEntry(data) {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    const history = raw ? JSON.parse(raw) : [];
    history.unshift({ ...data, calculatedAt: new Date().toISOString() });
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history.slice(0, 50)));
  } catch {
    // localStorage unavailable — history simply won't persist
  }
}

function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function initHistoryPage() {
  const list = document.getElementById("history-list");
  if (!list) return; // not on the history page

  const emptyMsg = document.getElementById("history-empty");
  const table = document.getElementById("history-table");
  const clearBtn = document.getElementById("clear-history");

  function render() {
    const history = loadHistory();
    list.innerHTML = "";

    if (history.length === 0) {
      emptyMsg.hidden = false;
      table.hidden = true;
      return;
    }
    emptyMsg.hidden = true;
    table.hidden = false;

    history.forEach((entry) => {
      const row = document.createElement("tr");
      row.style.borderBottom = "1px solid var(--line)";

      const when = new Date(entry.calculatedAt);
      const discountLabel = entry.discountType === "PERCENT"
        ? `${entry.discountValue}%`
        : `${formatMoney(entry.discountValue)} flat`;

      row.innerHTML = `
        <td style="padding: 10px 8px; color: var(--muted);">${when.toLocaleString()}</td>
        <td style="padding: 10px 8px; font-family: var(--font-mono);">${formatMoney(entry.originalPrice)}</td>
        <td style="padding: 10px 8px;">${discountLabel}</td>
        <td style="padding: 10px 8px; font-family: var(--font-mono);">${formatMoney(entry.amountSaved)}</td>
        <td style="padding: 10px 8px; font-family: var(--font-mono); font-weight: 600;">${formatMoney(entry.finalPrice)}</td>
      `;
      list.appendChild(row);
    });
  }

  clearBtn.addEventListener("click", () => {
    localStorage.removeItem(HISTORY_STORAGE_KEY);
    render();
  });

  render();
}

/* ---------------- Init ---------------- */

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initDrawer();
  initCalculator();
  initHistoryPage();
});

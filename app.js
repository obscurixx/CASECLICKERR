(function () {
  "use strict";

  const RARITIES = {
    consumer: { label: "Ширпотреб", color: "#b0c3d9", mult: 1 },
    industrial: { label: "Промышленное", color: "#5e98d9", mult: 1.4 },
    milspec: { label: "Армейское", color: "#4b69ff", mult: 2 },
    restricted: { label: "Запрещённое", color: "#8847ff", mult: 3.5 },
    classified: { label: "Засекреченное", color: "#d32ce6", mult: 6 },
    covert: { label: "Тайное", color: "#eb4b4b", mult: 12 },
    knife: { label: "Нож", color: "#ffd700", mult: 40 },
  };

  const WEAPONS = ["AK-47", "AWP", "M4A4", "M4A1-S", "Glock-18", "USP-S", "Desert Eagle", "P250", "FAMAS", "Galil AR", "SSG 08", "MAC-10", "UMP-45", "Нож"];
  const SKIN_NAMES = [
    "Азимов", "Вулкан", "Гипноз", "Неон", "Кровавый спорт", "Дракон", "Пустыня", "Водопад",
    "Призрак", "Тигр", "Ледяной", "Пламя", "Градиент", "Кибер", "Золото", "Тень",
  ];
  const CASE_ICONS = ["📦", "🎁", "💎", "🔥", "⚡", "🎯", "👑", "🗡️"];

  function rand(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function formatNum(n) {
    if (n >= 1e6) return (n / 1e6).toFixed(1) + "M";
    if (n >= 1e4) return (n / 1e3).toFixed(1) + "K";
    return Math.floor(n).toLocaleString("ru-RU");
  }

  function skinPrice(rarityKey) {
    const base = { consumer: 8, industrial: 18, milspec: 45, restricted: 120, classified: 350, covert: 900, knife: 4500 };
    const spread = 0.7 + Math.random() * 0.6;
    return Math.round(base[rarityKey] * spread);
  }

  function generateSkin(forcedRarity) {
    const keys = Object.keys(RARITIES);
    const rarityKey = forcedRarity || keys[Math.floor(Math.random() * keys.length)];
    const weapon = rarityKey === "knife" ? "Нож" : rand(WEAPONS.filter((w) => w !== "Нож"));
    return {
      id: uid(),
      weapon,
      name: rand(SKIN_NAMES),
      rarity: rarityKey,
      price: skinPrice(rarityKey),
      icon: rarityKey === "knife" ? "🔪" : "🔫",
    };
  }

  function skinLabel(s) {
    return `${s.weapon} | ${s.name}`;
  }

  const CASE_IMG = "assets/cases/";

  const CASES = [
    { id: "summer1", name: "Летний кейс #1", image: CASE_IMG + "summer1.png", price: 99, tier: "summer", pool: ["consumer", "consumer", "industrial", "milspec"] },
    { id: "summer2", name: "Летний кейс #2", image: CASE_IMG + "summer2.png", price: 199, tier: "summer", pool: ["consumer", "industrial", "milspec", "restricted"] },
    { id: "summer3", name: "Летний кейс #3", image: CASE_IMG + "summer3.png", price: 299, tier: "summer", pool: ["industrial", "milspec", "restricted", "classified"] },
    { id: "summer5", name: "Летний кейс #5", image: CASE_IMG + "summer5.png", price: 499, tier: "summer", pool: ["milspec", "restricted", "classified", "covert"] },
    { id: "shirpo", name: "ШИРПОКЕЙС", image: CASE_IMG + "shirpo.png", price: 39, tier: "budget", pool: ["consumer", "consumer", "consumer", "industrial"] },
    { id: "bomzh", name: "Кейс Бомжа", image: CASE_IMG + "bomzh.png", price: 149, tier: "mid", pool: ["consumer", "industrial", "milspec", "restricted"] },
    { id: "sept3", name: "3 сентября!", image: CASE_IMG + "sept3.png", price: 349, tier: "mid", pool: ["industrial", "milspec", "restricted", "classified"] },
    { id: "comeback", name: "COMEBACK кейс", image: CASE_IMG + "comeback.png", price: 899, tier: "premium", pool: ["restricted", "classified", "covert", "knife"] },
    { id: "jackpot", name: "Сорви куш", image: CASE_IMG + "jackpot.png", price: 1299, tier: "premium", pool: ["classified", "covert", "covert", "knife"] },
    { id: "starter", name: "Стартовый", icon: "📦", price: 25, tier: "budget", pool: ["consumer", "consumer", "industrial", "milspec"] },
    { id: "army", name: "Армейский", icon: "🎯", price: 59, tier: "budget", pool: ["consumer", "industrial", "milspec", "milspec", "restricted"] },
    { id: "dreams", name: "Грёзы и кошмары", icon: "⚡", price: 49, tier: "budget", pool: ["consumer", "industrial", "milspec", "restricted"] },
    { id: "red", name: "Красные скины", icon: "🔥", price: 185, tier: "mid", pool: ["industrial", "milspec", "restricted", "classified"] },
    { id: "spectrum", name: "Спектр", icon: "🎁", price: 149, tier: "mid", pool: ["industrial", "milspec", "restricted", "classified"] },
    { id: "yin", name: "Инь и Янь", icon: "☯️", price: 494, tier: "mid", pool: ["restricted", "classified", "covert"] },
    { id: "covert", name: "Тайное оружие", icon: "💎", price: 499, tier: "mid", pool: ["milspec", "restricted", "classified", "covert"] },
    { id: "global", name: "Глобал Элита", icon: "🏆", price: 799, tier: "premium", pool: ["milspec", "restricted", "classified", "covert"] },
    { id: "knife", name: "Ножевой", icon: "🗡️", price: 1200, tier: "premium", pool: ["restricted", "classified", "covert", "knife"] },
    { id: "ruby", name: "Рубиновый", icon: "👑", price: 1999, tier: "premium", pool: ["classified", "covert", "covert", "knife"] },
  ];

  const UPGRADES = [
    { id: "click", name: "Сильный палец", desc: "+1 за клик", baseCost: 50, costMult: 1.55, effect: (s) => { s.clickPower += 1; } },
    { id: "multi", name: "Критический клик", desc: "Множитель +10% — больше ₽ за клик и за авто-кликер", baseCost: 200, costMult: 1.7, effect: (s) => { s.multiplier += 0.1; } },
    { id: "auto1", name: "Авто-кликер I", desc: "+1 в секунду", baseCost: 150, costMult: 1.6, effect: (s) => { s.autoPerSec += 1; } },
    { id: "auto2", name: "Авто-кликер II", desc: "+5 в секунду", baseCost: 800, costMult: 1.75, effect: (s) => { s.autoPerSec += 5; } },
    { id: "auto3", name: "Ферма ботов", desc: "+25 в секунду", baseCost: 5000, costMult: 1.85, effect: (s) => { s.autoPerSec += 25; } },
    { id: "lucky", name: "Удача кликера", desc: "Шанс ×2 за клик (15%)", baseCost: 1200, costMult: 1.65, effect: (s) => { s.luckyClick = true; } },
  ];

  const defaultState = () => ({
    balance: 100,
    totalClicks: 0,
    clickPower: 1,
    multiplier: 1,
    autoPerSec: 0,
    luckyClick: false,
    upgradeLevels: Object.fromEntries(UPGRADES.map((u) => [u.id, 0])),
    inventory: [],
    casesOpened: 0,
    upgradeSourceId: null,
    upgradeTargetId: null,
  });

  let state = loadState();
  let activeCase = null;
  let caseOpenCount = 1;
  let caseOpening = false;
  let caseOpenTimers = [];
  let saveTimer = null;
  let uiFlushScheduled = false;
  let lastClickAt = 0;
  const CLICK_COOLDOWN_MS = 40;
  const MAX_FLOATS = 5;
  const MAX_CASE_OPEN = 10;
  const ROULETTE_ANIM_MS = 4500;
  let autoTimer = null;
  let toastTimer = null;
  let fortuneRotation = 0;
  let fortuneSpinning = false;

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  function loadState() {
    try {
      const raw = localStorage.getItem("caseClickerSave");
      if (raw) return { ...defaultState(), ...JSON.parse(raw) };
    } catch (_) {}
    return defaultState();
  }

  function saveState() {
    localStorage.setItem("caseClickerSave", JSON.stringify(state));
  }

  function scheduleSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveState, 400);
  }

  function flushClickerUI() {
    if (uiFlushScheduled) return;
    uiFlushScheduled = true;
    requestAnimationFrame(() => {
      uiFlushScheduled = false;
      updateBalanceUI();
      updateClickerStats();
    });
  }

  function clickReward() {
    let amount = state.clickPower * state.multiplier;
    if (state.luckyClick && Math.random() < 0.15) amount *= 2;
    return Math.max(1, Math.floor(amount));
  }

  function addBalance(amount, opts = {}) {
    state.balance += amount;
    if (opts.saveNow) {
      saveState();
      updateBalanceUI();
    } else {
      scheduleSave();
      flushClickerUI();
    }
  }

  function updateBalanceUI() {
    $("#balanceDisplay").textContent = formatNum(state.balance);
  }

  function updateClickerStats() {
    $("#statClicks").textContent = formatNum(state.totalClicks);
    $("#statPerClick").textContent = formatNum(clickReward());
    $("#statPerSec").textContent = formatNum(Math.floor(state.autoPerSec * state.multiplier));
    $("#statMultiplier").textContent = "×" + state.multiplier.toFixed(1);
    $("#clickGainPreview").textContent = "+" + formatNum(clickReward());
  }

  function showFloat(amount) {
    const container = $("#clickFloats");
    if (!container) return;
    while (container.children.length >= MAX_FLOATS) {
      container.firstChild.remove();
    }
    const el = document.createElement("span");
    el.className = "click-float";
    el.textContent = "+" + formatNum(amount);
    el.style.left = 45 + (Math.random() * 10 - 5) + "%";
    container.appendChild(el);
    setTimeout(() => el.remove(), 850);
  }

  function onMainClick() {
    const now = performance.now();
    if (now - lastClickAt < CLICK_COOLDOWN_MS) return;
    lastClickAt = now;

    const gain = clickReward();
    state.totalClicks += 1;
    state.balance += gain;
    scheduleSave();
    flushClickerUI();
    if (state.totalClicks % 3 === 0) showFloat(gain);
  }

  function upgradeCost(def) {
    const lvl = state.upgradeLevels[def.id] || 0;
    return Math.floor(def.baseCost * Math.pow(def.costMult, lvl));
  }

  function renderUpgrades() {
    const list = $("#upgradeList");
    list.innerHTML = "";
    UPGRADES.forEach((def) => {
      const lvl = state.upgradeLevels[def.id] || 0;
      const cost = upgradeCost(def);
      const maxed = def.id === "lucky" && lvl >= 1;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "upgrade-item";
      btn.disabled = maxed || state.balance < cost;
      btn.innerHTML = `
        <div class="upgrade-item-top">
          <span class="upgrade-item-name">${def.name}</span>
          <span class="upgrade-item-lvl">ур. ${lvl}</span>
        </div>
        <span class="upgrade-item-desc">${def.desc}</span>
        <span class="upgrade-item-cost">${maxed ? "Макс." : cost + " ₽"}</span>
      `;
      btn.addEventListener("click", () => {
        if (maxed || state.balance < cost) return;
        state.balance -= cost;
        state.upgradeLevels[def.id] = lvl + 1;
        def.effect(state);
        saveState();
        updateBalanceUI();
        updateClickerStats();
        renderUpgrades();
      });
      list.appendChild(btn);
    });
  }

  function skinCardHTML(skin, opts = {}) {
    const r = RARITIES[skin.rarity];
    return `
      <article class="skin-card" data-skin-id="${skin.id}" style="--rarity-color: ${r.color}">
        <div class="skin-card-weapon">${skin.weapon}</div>
        <div class="skin-card-icon">${skin.icon}</div>
        <div class="skin-card-name">${skin.name}</div>
        <div class="skin-card-rarity">${r.label}</div>
        <div class="skin-card-price">${skin.price} ₽</div>
      </article>
    `;
  }

  function caseMatchesFilter(c, filter) {
    if (filter === "all") return true;
    return c.tier === filter;
  }

  function caseVisualHTML(c) {
    if (c.image) {
      return `<img src="${c.image}" alt="${c.name}" loading="lazy" />`;
    }
    return c.icon || "📦";
  }

  function renderCases(filter = "all") {
    const grid = $("#casesGrid");
    grid.innerHTML = "";
    CASES.filter((c) => caseMatchesFilter(c, filter)).forEach((c) => {
      const card = document.createElement("article");
      card.className = "case-card" + (c.image ? " case-card--image" : "");
      card.innerHTML = `
        <div class="case-card-visual">${caseVisualHTML(c)}</div>
        <div class="case-card-body">
          <h3>${c.name}</h3>
          <div class="case-card-meta">
            <span>${c.pool.length} редкостей</span>
            <span class="case-card-price">${c.price} ₽</span>
          </div>
        </div>
      `;
      card.addEventListener("click", () => openCaseModal(c));
      grid.appendChild(card);
    });
  }

  function sellSkin(skinId) {
    const idx = state.inventory.findIndex((s) => s.id === skinId);
    if (idx === -1) return;
    const skin = state.inventory[idx];
    state.balance += skin.price;
    state.inventory.splice(idx, 1);
    if (state.upgradeSourceId === skinId) state.upgradeSourceId = null;
    saveState();
    updateBalanceUI();
    showToast(`Продано: ${skinLabel(skin)} (+${skin.price} ₽)`, "success");
    renderInventory();
    renderUpgradePickers();
    renderUpgradeUI();
  }

  function sellAllSkins() {
    if (!state.inventory.length) return;
    const total = state.inventory.reduce((sum, s) => sum + s.price, 0);
    const count = state.inventory.length;
    state.balance += total;
    state.inventory = [];
    state.upgradeSourceId = null;
    saveState();
    updateBalanceUI();
    showToast(`Продано ${count} предм. (+${formatNum(total)} ₽)`, "success");
    renderInventory();
    renderUpgradePickers();
    renderUpgradeUI();
  }

  function buildRouletteItems(caseDef, winSkin, winIndex) {
    const items = [];
    for (let i = 0; i < 40; i++) {
      items.push(generateSkin(rand(caseDef.pool)));
    }
    if (winSkin) items[winIndex ?? 32] = winSkin;
    return items;
  }

  function renderItemsOnTrack(track, items) {
    track.innerHTML = "";
    items.forEach((s) => {
      const r = RARITIES[s.rarity];
      const div = document.createElement("div");
      div.className = "roulette-item";
      div.style.setProperty("--rarity-color", r.color);
      div.innerHTML = `<span>${s.icon}</span><span>${s.weapon}</span>`;
      track.appendChild(div);
    });
    track.dataset.items = JSON.stringify(items);
  }

  function createRouletteRow(caseDef, winSkin) {
    const row = document.createElement("div");
    row.className = "roulette-row";
    row.innerHTML = `
      <div class="roulette-wrap">
        <div class="roulette-pointer"></div>
        <div class="roulette-track"></div>
      </div>
    `;
    const track = row.querySelector(".roulette-track");
    const items = buildRouletteItems(caseDef, winSkin);
    renderItemsOnTrack(track, items);
    return { row, track };
  }

  function renderCasePreview() {
    const container = $("#roulettesMulti");
    container.innerHTML = "";
    if (!activeCase) return;
    container.appendChild(createRouletteRow(activeCase).row);
  }

  function updateCaseQtyUI() {
    if (!activeCase) return;
    $("#caseModalPrice").textContent = activeCase.price;
    $("#caseQtyDisplay").textContent = caseOpenCount;
    $("#caseTotalPrice").textContent = (activeCase.price * caseOpenCount).toLocaleString("ru-RU");
    $$(".case-qty-btn").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.qty) === caseOpenCount);
      btn.disabled = caseOpening;
    });
    const total = activeCase.price * caseOpenCount;
    const btn = $("#openCaseBtn");
    btn.textContent = caseOpenCount > 1 ? `Открыть ×${caseOpenCount}` : "Открыть";
    btn.disabled = caseOpening || state.balance < total;
  }

  function initCaseQtyButtons() {
    const wrap = $("#caseQtyBtns");
    if (!wrap || wrap.childElementCount) return;
    for (let n = 1; n <= MAX_CASE_OPEN; n++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "case-qty-btn" + (n === 1 ? " active" : "");
      btn.dataset.qty = String(n);
      btn.textContent = String(n);
      btn.addEventListener("click", () => {
        if (caseOpening) return;
        caseOpenCount = n;
        updateCaseQtyUI();
      });
      wrap.appendChild(btn);
    }
  }

  function openCaseModal(caseDef) {
    activeCase = caseDef;
    caseOpenCount = 1;
    caseOpening = false;
    const titleEl = $("#caseModalTitle");
    if (caseDef.image) {
      titleEl.innerHTML = `<span class="modal-case-title"><img src="${caseDef.image}" alt="" class="modal-case-thumb" />${caseDef.name}</span>`;
    } else {
      titleEl.textContent = caseDef.name;
    }
    $("#caseResult").classList.add("hidden");
    $("#openCaseBtn").classList.remove("hidden");
    $(".modal-actions").classList.remove("hidden");
    $(".case-qty").classList.remove("hidden");
    renderCasePreview();
    updateCaseQtyUI();
    $("#caseModal").classList.remove("hidden");
  }

  function rollExpensiveSkin(caseDef) {
    const order = ["covert", "classified", "restricted"];
    for (const r of order) {
      if (caseDef.pool.includes(r)) return generateSkin(r);
    }
    return generateSkin(caseDef.pool[caseDef.pool.length - 1]);
  }

  function rollCaseSkin(caseDef) {
    state.casesOpened = (state.casesOpened || 0) + 1;
    const n = state.casesOpened;

    if (n % 10 === 0) return generateSkin("knife");
    if (n % 5 === 0) return rollExpensiveSkin(caseDef);

    const weights = caseDef.pool.map((r, i) => ({ r, w: caseDef.pool.length - i }));
    const total = weights.reduce((a, b) => a + b.w, 0);
    let roll = Math.random() * total;
    for (const { r, w } of weights) {
      roll -= w;
      if (roll <= 0) return generateSkin(r);
    }
    return generateSkin(caseDef.pool[caseDef.pool.length - 1]);
  }

  function animateRouletteTrack(track, onDone) {
    const winIndex = 32;
    const itemW = track.closest(".roulette-row") ? 96 : 108;
    const center = track.parentElement.offsetWidth / 2;
    const target = winIndex * itemW - center + itemW / 2 + 8;

    track.style.transition = "none";
    track.style.transform = "translateX(0)";
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        track.style.transition = `transform ${ROULETTE_ANIM_MS}ms cubic-bezier(0.12, 0.8, 0.2, 1)`;
        track.style.transform = `translateX(-${target}px)`;
      });
    });

    setTimeout(onDone, ROULETTE_ANIM_MS + 80);
  }

  function showCaseResults(wins) {
    $("#openCaseBtn").classList.add("hidden");
    $(".modal-actions").classList.add("hidden");
    $(".case-qty").classList.add("hidden");
    $("#caseResult").classList.remove("hidden");
    $("#resultCount").textContent = String(wins.length);
    const grid = $("#resultGrid");
    grid.innerHTML = wins
      .map(
        (w) =>
          `<div class="inventory-item result-item">${skinCardHTML(w)}<button type="button" class="btn-sell" data-sell-result="${w.id}">Продать ${w.price} ₽</button></div>`
      )
      .join("");
    grid.querySelectorAll("[data-sell-result]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        sellSkin(btn.dataset.sellResult);
        btn.closest(".inventory-item")?.remove();
      });
    });
  }

  function clearCaseOpenTimers() {
    caseOpenTimers.forEach(clearTimeout);
    caseOpenTimers = [];
  }

  function closeCaseModal() {
    const wasOpening = caseOpening;
    clearCaseOpenTimers();
    $("#caseModal").classList.add("hidden");
    activeCase = null;
    caseOpening = false;
    caseOpenCount = 1;
    const titleEl = $("#caseModalTitle");
    if (titleEl) titleEl.textContent = "Кейс";
    if (wasOpening) showToast("Скины уже в инвентаре", "success");
  }

  function openCase() {
    if (!activeCase || caseOpening) return;

    const count = caseOpenCount;
    const total = activeCase.price * count;
    if (state.balance < total) {
      showToast("Недостаточно монет!", "fail");
      return;
    }

    const wins = [];
    for (let i = 0; i < count; i++) wins.push(rollCaseSkin(activeCase));

    state.balance -= total;
    wins.forEach((w) => state.inventory.push(w));
    updateBalanceUI();
    saveState();
    renderInventory();
    renderUpgradePickers();

    caseOpening = true;
    clearCaseOpenTimers();
    $("#openCaseBtn").disabled = true;
    $$(".case-qty-btn").forEach((b) => (b.disabled = true));

    const container = $("#roulettesMulti");
    container.innerHTML = "";
    const tracks = wins.map((win) => {
      const { row, track } = createRouletteRow(activeCase, win);
      container.appendChild(row);
      return track;
    });

    let done = 0;
    tracks.forEach((track) => {
      animateRouletteTrack(track, () => {
        done += 1;
        if (done < count) return;
        caseOpening = false;
        showCaseResults(wins);
      });
    });
  }

  function renderInventory() {
    const grid = $("#inventoryGrid");
    const empty = $("#inventoryEmpty");
    const sellAllBtn = $("#sellAllBtn");
    grid.innerHTML = "";
    $("#inventoryCount").textContent = state.inventory.length + " предметов";

    if (!state.inventory.length) {
      empty.classList.remove("hidden");
      if (sellAllBtn) sellAllBtn.classList.add("hidden");
      return;
    }
    empty.classList.add("hidden");
    if (sellAllBtn) sellAllBtn.classList.remove("hidden");

    state.inventory.forEach((skin) => {
      const wrap = document.createElement("div");
      wrap.className = "inventory-item";
      wrap.innerHTML =
        skinCardHTML(skin) +
        `<button type="button" class="btn-sell" data-sell-id="${skin.id}">Продать ${skin.price} ₽</button>`;
      const card = wrap.querySelector(".skin-card");
      const sellBtn = wrap.querySelector(".btn-sell");
      card.addEventListener("click", () => {
        state.upgradeSourceId = skin.id;
        navigate("upgrader");
        renderUpgradeUI();
      });
      sellBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        sellSkin(skin.id);
      });
      grid.appendChild(wrap);
    });
  }

  const TARGET_SKINS = (() => {
    const list = [];
    ["restricted", "classified", "covert", "knife"].forEach((r) => {
      for (let i = 0; i < 4; i++) list.push(generateSkin(r));
    });
    return list;
  })();

  function getSkinById(id) {
    return state.inventory.find((s) => s.id === id);
  }

  function getTargetById(id) {
    return TARGET_SKINS.find((s) => s.id === id);
  }

  function upgradeChance(source, target) {
    if (!source || !target) return 0;
    const ratio = source.price / target.price;
    const base = Math.min(75, Math.max(3, ratio * 85));
    return Math.round(base * 10) / 10;
  }

  function fortuneChancePct(chancePercent) {
    return Math.min(75, Math.max(3, chancePercent || 3));
  }

  function fortuneGreenDeg(chancePercent) {
    return (fortuneChancePct(chancePercent) / 100) * 360;
  }

  function updateFortuneWheel(chancePercent) {
    const inner = $("#fortuneWheelInner");
    if (!inner) return;
    inner.style.setProperty("--green-pct", fortuneChancePct(chancePercent) + "%");
  }

  /** Угол сектора под стрелкой (0° = верх, по часовой). */
  function getAngleUnderPointer(rotationDeg) {
    const mod = ((rotationDeg % 360) + 360) % 360;
    return (360 - mod) % 360;
  }

  function isGreenZone(rotationDeg, greenDeg) {
    return getAngleUnderPointer(rotationDeg) < greenDeg - 0.5;
  }

  function pickStopAngle(desiredWin, greenDeg) {
    const pad = Math.min(10, Math.max(4, greenDeg * 0.08));
    if (desiredWin) {
      if (greenDeg <= pad * 2) return greenDeg / 2;
      return pad + Math.random() * (greenDeg - pad * 2);
    }
    const redStart = greenDeg + pad;
    const redEnd = 360 - pad;
    if (redEnd <= redStart) return greenDeg + (360 - greenDeg) / 2;
    return redStart + Math.random() * (redEnd - redStart);
  }

  function spinFortuneWheel(desiredWin, chancePercent, onDone) {
    const wheel = $("#fortuneWheel");
    const stage = $(".fortune-wheel-stage");
    if (!wheel || !stage) {
      onDone(desiredWin);
      return;
    }

    const greenDeg = fortuneGreenDeg(chancePercent);
    const stopAngle = pickStopAngle(desiredWin, greenDeg);
    const spins = 5 + Math.floor(Math.random() * 3);
    fortuneRotation = spins * 360 + (360 - stopAngle);
    const animMs = 4200;
    const easing = "cubic-bezier(0.12, 0.75, 0.1, 1)";

    stage.classList.remove("is-win", "is-lose", "is-spinning");
    wheel.style.transition = "none";
    wheel.style.transform = "rotate(0deg)";
    void wheel.offsetHeight;

    requestAnimationFrame(() => {
      stage.classList.add("is-spinning");
      wheel.style.transition = `transform ${animMs}ms ${easing}`;
      wheel.style.transform = `rotate(${fortuneRotation}deg)`;
    });

    setTimeout(() => {
      stage.classList.remove("is-spinning");
      const actualWin = isGreenZone(fortuneRotation, greenDeg);
      stage.classList.add(actualWin ? "is-win" : "is-lose");
      onDone(actualWin);
    }, animMs + 80);
  }

  function renderUpgradeUI() {
    const source = state.upgradeSourceId ? getSkinById(state.upgradeSourceId) : null;
    const target = state.upgradeTargetId ? getTargetById(state.upgradeTargetId) : null;

    const srcSlot = $("#upgradeSourceSlot");
    const tgtSlot = $("#upgradeTargetSlot");

    if (source) {
      srcSlot.innerHTML = `<span class="slot-label">Ваш предмет</span>${skinCardHTML(source)}`;
      bindSkinSelect(srcSlot, () => {});
    } else {
      srcSlot.innerHTML = `<span class="slot-label">Ваш предмет</span><div class="slot-empty">Выберите из инвентаря</div>`;
    }

    if (target) {
      tgtSlot.innerHTML = `<span class="slot-label">Цель апгрейда</span>${skinCardHTML(target)}`;
    } else {
      tgtSlot.innerHTML = `<span class="slot-label">Цель апгрейда</span><div class="slot-empty">Выберите скин</div>`;
    }

    const chance = upgradeChance(source, target);
    updateFortuneWheel(source && target ? chance : 3);
    $("#upgradeChance").textContent = source && target ? chance + "%" : "—";
    $("#upgradeNote").textContent =
      source && target
        ? `Риск: ${source.price} ₽ → ${target.price} ₽`
        : "Выберите предмет и цель";
    $("#upgradeRollBtn").disabled = !(source && target) || fortuneSpinning;
  }

  function bindSkinSelect(container, onSelect) {
    const card = container.querySelector(".skin-card");
    if (card) card.addEventListener("click", onSelect);
  }

  function renderUpgradePickers() {
    const invPicker = $("#upgradeInventoryPicker");
    const tgtPicker = $("#upgradeTargetPicker");
    invPicker.innerHTML = "";
    tgtPicker.innerHTML = "";

    if (!state.inventory.length) {
      invPicker.innerHTML = '<p class="slot-empty">Инвентарь пуст</p>';
    } else {
      state.inventory.forEach((skin) => {
        const wrap = document.createElement("div");
        wrap.innerHTML = skinCardHTML(skin);
        const card = wrap.firstElementChild;
        if (state.upgradeSourceId === skin.id) card.classList.add("selected");
        card.addEventListener("click", () => {
          state.upgradeSourceId = skin.id;
          saveState();
          renderUpgradeUI();
          renderUpgradePickers();
        });
        invPicker.appendChild(card);
      });
    }

    const source = state.upgradeSourceId ? getSkinById(state.upgradeSourceId) : null;
    TARGET_SKINS.filter((t) => !source || t.price > source.price).forEach((skin) => {
      const wrap = document.createElement("div");
      wrap.innerHTML = skinCardHTML(skin);
      const card = wrap.firstElementChild;
      if (state.upgradeTargetId === skin.id) card.classList.add("selected");
      card.addEventListener("click", () => {
        state.upgradeTargetId = skin.id;
        saveState();
        renderUpgradeUI();
        renderUpgradePickers();
      });
      tgtPicker.appendChild(card);
    });
  }

  function doUpgrade() {
    const source = getSkinById(state.upgradeSourceId);
    const target = getTargetById(state.upgradeTargetId);
    if (!source || !target || fortuneSpinning) return;

    const chancePct = upgradeChance(source, target);
    const desiredWin = Math.random() < chancePct / 100;

    fortuneSpinning = true;
    $("#upgradeRollBtn").disabled = true;

    spinFortuneWheel(desiredWin, chancePct, (actualWin) => {
      state.inventory = state.inventory.filter((s) => s.id !== source.id);
      state.upgradeSourceId = null;
      state.upgradeTargetId = null;

      if (actualWin) {
        const won = { ...target, id: uid() };
        state.inventory.push(won);
        showToast(`Успех! ${skinLabel(won)}`, "success");
      } else {
        showToast("Провал — предмет потерян", "fail");
      }

      fortuneSpinning = false;
      saveState();
      renderInventory();
      renderUpgradeUI();
      renderUpgradePickers();
    });
  }

  function showToast(msg, type) {
    const t = $("#toast");
    t.textContent = msg;
    t.className = "toast " + type;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add("hidden"), 3200);
  }

  function navigate(page) {
    $$(".page").forEach((p) => p.classList.remove("active"));
    $$(".nav-btn").forEach((b) => b.classList.remove("active"));
    const el = $("#page-" + page);
    if (el) el.classList.add("active");
    const btn = document.querySelector(`.nav-btn[data-nav="${page}"]`);
    if (btn) btn.classList.add("active");
    if (page === "inventory") renderInventory();
    if (page === "cases") renderCases(document.querySelector(".filter-btn.active")?.dataset.filter || "all");
    if (page === "upgrader") {
      renderUpgradeUI();
      renderUpgradePickers();
    }
  }

  function startAutoClicker() {
    if (autoTimer) clearInterval(autoTimer);
    autoTimer = setInterval(() => {
      if (state.autoPerSec <= 0) return;
      const gain = Math.floor(state.autoPerSec * state.multiplier);
      if (gain > 0) {
        state.balance += gain;
        scheduleSave();
        flushClickerUI();
      }
    }, 1000);
  }

  function initNav() {
    $$(".nav-btn, .logo").forEach((el) => {
      el.addEventListener("click", (e) => {
        const page = el.dataset.nav;
        if (page) {
          e.preventDefault();
          navigate(page);
        }
      });
    });

    $$(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderCases(btn.dataset.filter);
      });
    });
  }

  function initModal() {
    initCaseQtyButtons();
    $$("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", closeCaseModal);
    });
    $("#openCaseBtn").addEventListener("click", openCase);
    const sellAllBtn = $("#sellAllBtn");
    if (sellAllBtn) sellAllBtn.addEventListener("click", sellAllSkins);
  }

  function init() {
    $("#mainClickBtn").addEventListener("click", onMainClick);
    $("#upgradeRollBtn").addEventListener("click", doUpgrade);

    initNav();
    initModal();
    updateBalanceUI();
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && activeCase && !caseOpening) updateCaseQtyUI();
    });
    updateClickerStats();
    renderUpgrades();
    renderCases();
    renderInventory();
    renderUpgradePickers();
    updateFortuneWheel(3);
    const wheel = $("#fortuneWheel");
    if (wheel) {
      wheel.style.transform = "rotate(0deg)";
      wheel.style.removeProperty("transition");
    }
    fortuneRotation = 0;
    startAutoClicker();

    if (location.hash) {
      const page = location.hash.replace("#", "");
      if (["clicker", "cases", "upgrader", "inventory"].includes(page)) navigate(page);
    }

    window.addEventListener("beforeunload", () => {
      clearTimeout(saveTimer);
      saveState();
    });
  }

  init();
})();

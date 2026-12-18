(function () {
  const DATA = window.GAG_DATA;
  if (!DATA) return;

  const state = {
    cropId: "candy_blossom",
    weight: 12,
    qty: 1,
    friendBoost: 0,
    variant: "rainbow",
    mutations: new Set(["shocked", "celestial", "frozen"]),
    myOffer: [],
    theirOffer: []
  };

  const $ = (id) => document.getElementById(id);

  function fmtShort(num) {
    if (!Number.isFinite(num) || num <= 0) return "0";
    const units = [
      [1e15, "Qa"],
      [1e12, "T"],
      [1e9, "B"],
      [1e6, "M"],
      [1e3, "K"]
    ];
    for (const [v, s] of units) {
      if (num >= v) return (num / v).toFixed(2).replace(/\.00$/, "") + s;
    }
    return Math.round(num).toLocaleString("en-US");
  }

  function getCrop(id) {
    return DATA.crops.find((c) => c.id === id) || DATA.crops[0];
  }

  function getVariantMult(id) {
    return (DATA.variants.find((v) => v.id === id) || DATA.variants[0]).mult;
  }

  function compute() {
    const crop = getCrop(state.cropId);
    const vMult = getVariantMult(state.variant);
    let envBonus = 0;
    const chosen = [];
    for (const m of DATA.mutations) {
      if (state.mutations.has(m.id)) {
        envBonus += m.mult - 1;
        chosen.push(m);
      }
    }
    const envMult = 1 + envBonus;
    const totalMult = vMult * envMult;
    const weight = Math.max(0.01, Number(state.weight) || crop.baseWeight);
    const ratio = weight / crop.baseWeight;
    const weightFactor = Math.max(1, ratio * ratio);
    const friendFactor = 1 + (Math.max(0, Math.min(50, Number(state.friendBoost) || 0)) / 100);
    const qty = Math.max(1, Math.floor(Number(state.qty) || 1));
    const singleValue = Math.round(crop.baseValue * weightFactor * totalMult * friendFactor);
    const totalValue = singleValue * qty;
    return { crop, vMult, envMult, totalMult, weight, weightFactor, friendFactor, qty, singleValue, totalValue, chosen };
  }

  function renderCropSelect() {
    const sel = $("cropSelect");
    const catFilter = $("catFilter") ? $("catFilter").value : "ALL";
    sel.innerHTML = "";
    DATA.crops
      .filter((c) => catFilter === "ALL" || c.category === catFilter)
      .forEach((c) => {
        const opt = document.createElement("option");
        opt.value = c.id;
        opt.textContent = `${c.name} (${c.rarity} · Base ${fmtShort(c.baseValue)}¢ / ${c.baseWeight}kg)`;
        if (c.id === state.cropId) opt.selected = true;
        sel.appendChild(opt);
      });
    if (!sel.value && sel.options.length) {
      state.cropId = sel.options[0].value;
      sel.value = state.cropId;
    }
  }

  function renderMutations() {
    const grid = $("mutGrid");
    const q = ($("mutSearch")?.value || "").trim().toLowerCase();
    grid.innerHTML = "";
    DATA.mutations
      .filter((m) => !q || m.name.toLowerCase().includes(q) || m.source.toLowerCase().includes(q))
      .forEach((m) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mut-chip" + (state.mutations.has(m.id) ? " active" : "");
        btn.dataset.mut = m.id;
        btn.innerHTML = `<span class="m-name">${m.name}</span><span class="m-mult">${m.mult}x</span><span class="m-src">${m.source}</span>`;
        btn.addEventListener("click", () => toggleMutation(m));
        grid.appendChild(btn);
      });
  }

  function toggleMutation(m) {
    const note = $("conflictNote");
    if (state.mutations.has(m.id)) {
      state.mutations.delete(m.id);
      if (note) note.classList.remove("show");
    } else {
      let replaced = null;
      if (m.group) {
        for (const other of DATA.mutations) {
          if (other.id !== m.id && other.group === m.group && state.mutations.has(other.id)) {
            state.mutations.delete(other.id);
            replaced = other.name;
          }
        }
      }
      state.mutations.add(m.id);
      if (note) {
        if (replaced) {
          note.textContent = `Auto-switched mutually exclusive mutation: replaced ${replaced} with ${m.name} (cannot stack together in-game).`;
          note.classList.add("show");
        } else {
          note.classList.remove("show");
        }
      }
    }
    renderMutations();
    updateUI();
  }

  function updateUI() {
    const r = compute();
    $("resMain").textContent = `${fmtShort(r.totalValue)} Sheckles`;
    $("resExact").textContent = `${r.totalValue.toLocaleString("en-US")} ¢${r.qty > 1 ? ` (${fmtShort(r.singleValue)}¢ each × ${r.qty})` : ""}`;
    $("resTotalMult").textContent = `${r.totalMult.toLocaleString("en-US")}x`;
    $("resWeightFactor").textContent = `${r.weightFactor.toFixed(2)}x`;
    $("cropMeta").textContent = `Base: ${r.crop.baseValue.toLocaleString("en-US")}¢ at ${r.crop.baseWeight} kg · Rarity: ${r.crop.rarity}`;

    const envStr = r.chosen.length ? `1 + (${r.chosen.map((m) => `${m.mult - 1}`).join(" + ")}) = ${r.envMult}x` : "1x (no env mutations)";
    $("formulaText").textContent = `${fmtShort(r.crop.baseValue)} × (${r.weight}/${r.crop.baseWeight})²[${r.weightFactor.toFixed(2)}x] × ${r.vMult}x Variant × (${envStr})${r.friendFactor > 1 ? ` × ${r.friendFactor.toFixed(2)} Friend` : ""}`;

    document.querySelectorAll(".variant-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.variant === state.variant);
    });

    const slider = $("weightSlider");
    if (slider) {
      const maxW = Math.max(50, Math.round(r.crop.baseWeight * 15));
      slider.max = String(maxW);
      slider.value = String(Math.min(maxW, state.weight));
    }
    const wIn = $("weightInput");
    if (wIn && document.activeElement !== wIn) wIn.value = String(state.weight);
    const fbLbl = $("friendBoostVal");
    if (fbLbl) fbLbl.textContent = `+${state.friendBoost}%`;

    updateReverse();
  }

  function updateReverse() {
    const targetInput = $("targetValueInput");
    const out = $("reverseOutput");
    if (!targetInput || !out) return;
    const raw = Number(targetInput.value);
    if (!Number.isFinite(raw) || raw <= 0) {
      out.textContent = "Enter a target Sheckles goal above to see required crop weight.";
      return;
    }
    const r = compute();
    const denom = r.crop.baseValue * r.totalMult * r.friendFactor;
    const neededRatioSq = raw / denom;
    if (neededRatioSq <= 1) {
      out.textContent = `Already reached at base weight (${r.crop.baseWeight} kg gives ${fmtShort(denom)}¢)!`;
    } else {
      const neededKg = r.crop.baseWeight * Math.sqrt(neededRatioSq);
      out.textContent = `Target ${fmtShort(raw)}¢ requires ≈ ${neededKg.toFixed(2)} kg ${r.crop.name} with current mutations.`;
    }
  }

  function renderWfl() {
    const renderSide = (arr, listId, sumId, sideKey) => {
      const ul = $(listId);
      ul.innerHTML = "";
      let sum = 0;
      arr.forEach((item, idx) => {
        sum += item.value;
        const li = document.createElement("li");
        li.className = "offer-item";
        li.innerHTML = `<span><strong>${item.label}</strong><br><small style="color:var(--muted)">${item.detail}</small></span><span><strong>${fmtShort(item.value)}¢</strong> <button type="button" class="offer-del" aria-label="Remove">✕</button></span>`;
        li.querySelector(".offer-del").addEventListener("click", () => {
          state[sideKey].splice(idx, 1);
          renderWfl();
        });
        ul.appendChild(li);
      });
      if (!arr.length) {
        ul.innerHTML = `<li class="offer-item" style="color:var(--muted)">No items added yet. Build a fruit in the calculator and click "Add to ${sideKey === "myOffer" ? "My" : "Their"} Offer".</li>`;
      }
      $(sumId).textContent = `${fmtShort(sum)} Sheckles`;
      return sum;
    };

    const mine = renderSide(state.myOffer, "myOfferList", "myOfferSum", "myOffer");
    const theirs = renderSide(state.theirOffer, "theirOfferList", "theirOfferSum", "theirOffer");
    const verdict = $("wflVerdict");
    if (!mine && !theirs) {
      verdict.className = "wfl-verdict fair";
      verdict.innerHTML = `<span>⚖️ Add fruits to both sides to calculate W / F / L</span><span>0% diff</span>`;
      return;
    }
    const diff = theirs - mine;
    const pct = mine > 0 ? (diff / mine) * 100 : 100;
    if (pct >= 10) {
      verdict.className = "wfl-verdict win";
      verdict.innerHTML = `<span>✅ WIN TRADE (+${fmtShort(diff)}¢ profit)</span><span>+${pct.toFixed(1)}%</span>`;
    } else if (pct <= -10) {
      verdict.className = "wfl-verdict lose";
      verdict.innerHTML = `<span>⚠️ LOSE TRADE (${fmtShort(diff)}¢ loss)</span><span>${pct.toFixed(1)}%</span>`;
    } else {
      verdict.className = "wfl-verdict fair";
      verdict.innerHTML = `<span>⚖️ FAIR TRADE (${diff >= 0 ? "+" : ""}${fmtShort(diff)}¢)</span><span>${pct >= 0 ? "+" : ""}${pct.toFixed(1)}%</span>`;
    }
  }

  function addCurrentToOffer(sideKey) {
    const r = compute();
    const mutNames = r.chosen.map((m) => m.name).join(", ") || "No Env";
    state[sideKey].push({
      label: `${r.qty > 1 ? r.qty + "× " : ""}${r.crop.name} (${r.weight}kg)`,
      detail: `${state.variant.toUpperCase()} · ${mutNames}`,
      value: r.totalValue
    });
    renderWfl();
    showToast(`Added ${r.crop.name} (${fmtShort(r.totalValue)}¢) to ${sideKey === "myOffer" ? "My Offer" : "Their Offer"}!`);
  }

  function showToast(msg) {
    const t = $("toast");
    if (!t) return;
    t.textContent = msg;
    clearTimeout(t._timer);
    t._timer = setTimeout(() => { t.textContent = ""; }, 2800);
  }

  function applyPreset(p) {
    state.cropId = p.crop;
    state.weight = p.weight;
    state.variant = p.variant;
    state.mutations = new Set(p.mutations);
    state.qty = 1;
    if ($("catFilter")) $("catFilter").value = "ALL";
    renderCropSelect();
    if ($("qtyInput")) $("qtyInput").value = "1";
    renderMutations();
    updateUI();
    showToast(`Loaded preset: ${p.label}`);
  }

  function loadFromQuery() {
    const q = new URLSearchParams(location.search);
    if (q.get("crop") && DATA.crops.some((c) => c.id === q.get("crop"))) state.cropId = q.get("crop");
    if (q.get("w") && Number(q.get("w")) > 0) state.weight = Number(q.get("w"));
    if (q.get("v") && DATA.variants.some((v) => v.id === q.get("v"))) state.variant = q.get("v");
    if (q.has("m")) {
      const list = q.get("m").split(",").filter((id) => DATA.mutations.some((m) => m.id === id));
      state.mutations = new Set(list);
    }
    if (q.get("preset")) {
      const p = DATA.presets.find((x) => x.id === q.get("preset"));
      if (p) {
        state.cropId = p.crop;
        state.weight = p.weight;
        state.variant = p.variant;
        state.mutations = new Set(p.mutations);
      }
    }
  }

  function init() {
    loadFromQuery();
    renderCropSelect();
    renderMutations();

    const presetRow = $("presetRow");
    if (presetRow) {
      DATA.presets.forEach((p) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "preset-btn";
        btn.textContent = p.label;
        btn.addEventListener("click", () => applyPreset(p));
        presetRow.appendChild(btn);
      });
    }

    $("cropSelect").addEventListener("change", (e) => {
      state.cropId = e.target.value;
      const c = getCrop(state.cropId);
      state.weight = Number((c.baseWeight * 2).toFixed(2));
      updateUI();
    });
    if ($("catFilter")) {
      $("catFilter").addEventListener("change", () => {
        renderCropSelect();
        updateUI();
      });
    }
    $("weightInput").addEventListener("input", (e) => {
      const v = Number(e.target.value);
      if (v > 0) {
        state.weight = v;
        updateUI();
      }
    });
    $("weightSlider").addEventListener("input", (e) => {
      state.weight = Number(e.target.value);
      $("weightInput").value = String(state.weight);
      updateUI();
    });
    $("qtyInput").addEventListener("input", (e) => {
      state.qty = Math.max(1, Number(e.target.value) || 1);
      updateUI();
    });
    $("friendBoost").addEventListener("input", (e) => {
      state.friendBoost = Number(e.target.value) || 0;
      updateUI();
    });
    $("mutSearch").addEventListener("input", renderMutations);
    $("clearMutBtn").addEventListener("click", () => {
      state.mutations.clear();
      $("conflictNote").classList.remove("show");
      renderMutations();
      updateUI();
    });
    document.querySelectorAll(".variant-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.variant = btn.dataset.variant;
        updateUI();
      });
    });

    $("copySummaryBtn").addEventListener("click", async () => {
      const r = compute();
      const text = `${r.crop.name} (${r.weight}kg) · ${state.variant.toUpperCase()} · Mutations: ${r.chosen.map((m) => m.name).join(", ") || "None"} · Total Multiplier: ${r.totalMult}x · Value: ${fmtShort(r.totalValue)} Sheckles (${r.totalValue.toLocaleString("en-US")}¢)`;
      try {
        await navigator.clipboard.writeText(text);
        showToast("Copied crop valuation to clipboard!");
      } catch {
        showToast(text);
      }
    });

    $("shareLinkBtn").addEventListener("click", async () => {
      const u = new URL(location.href);
      u.search = "";
      u.searchParams.set("crop", state.cropId);
      u.searchParams.set("w", String(state.weight));
      u.searchParams.set("v", state.variant);
      u.searchParams.set("m", [...state.mutations].join(","));
      try {
        await navigator.clipboard.writeText(u.href);
        showToast("Copied shareable calculation link!");
      } catch {
        showToast(u.href);
      }
    });

    $("addMyOfferBtn").addEventListener("click", () => addCurrentToOffer("myOffer"));
    $("addTheirOfferBtn").addEventListener("click", () => addCurrentToOffer("theirOffer"));
    $("targetValueInput").addEventListener("input", updateReverse);

    document.querySelectorAll(".mode-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".mode-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        const mode = tab.dataset.mode;
        $("wflPanel").classList.toggle("active", mode === "wfl");
        if (mode === "wfl") {
          renderWfl();
          $("wflPanel").scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    });

    updateUI();
    renderWfl();
  }

  document.addEventListener("DOMContentLoaded", init);
})();

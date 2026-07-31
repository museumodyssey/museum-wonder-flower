(function () {
  "use strict";
  const categories = window.FLOWER_MISSIONS;
  const flower = document.querySelector("#flower");
  const welcome = document.querySelector("#welcome");
  const garden = document.querySelector("#garden");
  const dialog = document.querySelector("#missionDialog");
  const card = document.querySelector("#missionCard");
  let currentCategory = null;
  let currentIndex = -1;
  let soundOn = false;

  categories.forEach((category, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "petal";
    button.style.setProperty("--petal", category.color);
    button.style.setProperty("--i", index);
    button.style.setProperty("--angle", `${index * (360 / categories.length)}deg`);
    button.setAttribute("aria-label", `${category.en} · ${category.tr}`);
    button.innerHTML = `<span aria-hidden="true">${category.icon}</span><strong>${category.en}</strong><small>${category.tr}</small>`;
    button.addEventListener("click", () => showMission(category));
    flower.appendChild(button);
  });

  document.querySelector("#bloomButton").addEventListener("click", () => {
    popSound(390);
    welcome.classList.add("leaving");
    setTimeout(() => {
      welcome.hidden = true;
      garden.hidden = false;
      requestAnimationFrame(() => garden.classList.add("open"));
      document.querySelector(".petal").focus({ preventScroll: true });
    }, 550);
  });

  document.querySelector("#surpriseButton").addEventListener("click", () => {
    showMission(categories[Math.floor(Math.random() * categories.length)]);
  });

  function showMission(category, different = false) {
    currentCategory = category;
    let next = Math.floor(Math.random() * category.missions.length);
    while (different && next === currentIndex) next = Math.floor(Math.random() * category.missions.length);
    currentIndex = next;
    const [en, tr] = category.missions[next];
    const offset = categories.indexOf(category) * 10;
    document.querySelector("#missionCategory").textContent = `${category.en} · ${category.tr}`;
    document.querySelector("#categoryIcon").textContent = category.icon;
    document.querySelector("#categoryIcon").style.background = category.color;
    document.querySelector("#missionNumber").textContent = String(offset + next + 1).padStart(2, "0");
    document.querySelector("#missionEn").textContent = en;
    document.querySelector("#missionTr").textContent = tr;
    document.querySelector("#shareStatus").textContent = "";
    card.style.setProperty("--accent", category.color);
    card.classList.remove("bounce-in");
    void card.offsetWidth;
    card.classList.add("bounce-in");
    if (!dialog.open) dialog.showModal();
    popSound(520);
  }

  function close() { if (dialog.open) dialog.close(); }
  document.querySelector("#anotherMission").addEventListener("click", () => showMission(currentCategory, true));
  document.querySelector("#backToFlower").addEventListener("click", close);
  document.querySelector("#closeDialog").addEventListener("click", close);
  dialog.addEventListener("click", event => { if (event.target === dialog) close(); });

  document.querySelector("#shareMission").addEventListener("click", async () => {
    const [en, tr] = currentCategory.missions[currentIndex];
    const text = `${currentCategory.icon} ${currentCategory.en} · ${currentCategory.tr}\n${en}\n${tr}\n\nThe Museum Wonder Flower`;
    const status = document.querySelector("#shareStatus");
    try {
      if (navigator.share) await navigator.share({ title:"The Museum Wonder Flower", text, url:location.href });
      else { await navigator.clipboard.writeText(`${text}\n${location.href}`); status.textContent = "Copied! · Kopyalandı!"; }
    } catch (error) { if (error.name !== "AbortError") status.textContent = "Sharing is unavailable · Paylaşım kullanılamıyor"; }
  });

  const soundButton = document.querySelector("#soundToggle");
  soundButton.addEventListener("click", () => {
    soundOn = !soundOn;
    soundButton.setAttribute("aria-pressed", String(soundOn));
    soundButton.querySelector("span").textContent = soundOn ? "Sesler açık" : "Sesler kapalı";
    if (soundOn) popSound(660);
  });

  function popSound(frequency) {
    if (!soundOn) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const context = new AudioContext();
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, context.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(frequency * 1.5, context.currentTime + .12);
      gain.gain.setValueAtTime(.08, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(.001, context.currentTime + .18);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(); oscillator.stop(context.currentTime + .18);
      oscillator.onended = () => context.close();
    } catch (_) {}
  }
})();

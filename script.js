const CONFIG = {
  herName: "ندى",
  petName: "ندوشتي",
  yourName: "أحمد",
  relationshipStart: "2026-11-11",
  birthday: "12-22",
  candles: 5,
  message: [
    "كل سنة وإنتي أحلى وأقرب إنسانة لقلبي ❤️🎂 النهاردة يوم مميز أوي عندي لأنه اليوم اللي جيتي فيه الدنيا وبقيتي بعد كده أحلى صدفة وأجمل رزق حصلي في حياتي 🤍✨",
    "أنا محظوظ بيكي أوي فوق ما تتخيلي 🥰 محظوظ بقلبك الطيب وحنيتك وبضحكتك اللي بتخلي أي يوم صعب يعدي على خير 😍 بجد وجودك بيفرق معايا في كل تفصيلة صغيرة وكبيرة ودايماً بتبقي مصدر الراحة والأمان ليا مهما كانت الدنيا حواليا صعبة 🫂💖",
    "بتمنالك سنة جديدة كلها فرحة ونجاح وراحة بال 🌷🎈 وربنا يحققلك كل أحلامك ويسعد قلبك دايماً وما أشوفش في عيونك الحلوة دي غير الفرحة وبس 👀♥️ وتفضلي دايماً القمر العسولة اللي خطفت قلبي من أول يوم 🌙❤️‍🔥",
    "ربنا يديمك نعمة في حياتي وما يحرمنيش منك أبداً 🤲🤍 ونفضل سوا دايماً في الحلو والمر ونكبر مع بعض سنة ورا سنة ❤️♾️ بحبك أوي أوي وكل سنة وإنتي طيبة يا حبيبتي 🌹❤️"
  ].join("\n\n"),
  photos: [
    "assets/1.jpg",
    "assets/2.jpg",
    "assets/3.jpg",
    "assets/4.jpg",
    "assets/5.jpg"
  ],
  photoCaptions: [
    "معاكي حتى أبسط طريق بيبقى حكاية حلوة.",
    "في دفا إيدك بلاقي راحة الدنيا كلها.",
    "نظرة منك كفاية تغيّر يومي كله.",
    "ضحكتك وكلامك بيخلّوا الوقت معاكي أحلى.",
    "وطول ما إحنا ماسكين إيد بعض، كل طريق ليه معنى."
  ],
  songs: [
    { title: "أيامي بيك", artist: "إليسا", src: "assets/song-1.mp3" },
    { title: "هكون لها طبعًا", artist: "أمير عيد", src: "assets/song-2.mp3" }
  ],
  reasons: [
    {
      title: "لمسة إيدك",
      text: "لمسة إيدك الناعمة أوي والدفا اللي فيها من أكتر الحاجات اللي بحبها. لما بمسك إيدك بحس إن الدنيا هديت، وإن مكاني اللي بحبه جنبك."
    },
    {
      title: "عيونك الحلوين",
      text: "عيونك الحلوين أوي أوي، فيهم كلام بيطمنّي من غير ما تتكلمي. كل مرة أبص فيهم بحس إني محظوظ إنك في حياتي."
    },
    {
      title: "حنّيتك وكلامك",
      text: "حنّيتك وكلامك الحلو والجميل بيخلّوا أي يوم صعب أخف. طريقتك في الاهتمام بيا ووجودك جنبي بيدّوني راحة وأمان مالهمش شبه."
    }
  ]
};

const cakeScene = document.getElementById("cakeScene");
const wishScene = document.getElementById("wishScene");
const messageScene = document.getElementById("messageScene");
const candlesContainer = document.getElementById("candles");
const candleCounter = document.getElementById("candleCounter");
const typedMessage = document.getElementById("typedMessage");
const typingCursor = document.getElementById("typingCursor");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const musicAudio = document.getElementById("musicAudio");
const musicPlay = document.getElementById("musicPlay");
const musicProgress = document.getElementById("musicProgress");
const envelopeButton = document.getElementById("envelopeButton");
const reasonsPanel = document.getElementById("reasonsPanel");

let candlesLeft = Math.max(0, Math.trunc(Number(CONFIG.candles) || 0));
let transitionStarted = false;
let typingStarted = false;

function formatNumber(number) {
  return String(number);
}

function updateCandleCounter() {
  candleCounter.textContent = `فاضل ${formatNumber(candlesLeft)} شمعة`;
}

function makeCandle(index) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "candle";
  button.setAttribute("aria-label", `إطفاء الشمعة ${formatNumber(index)}`);
  button.innerHTML = '<span class="flame" aria-hidden="true"></span><span class="smoke" aria-hidden="true"></span><span class="wick" aria-hidden="true"></span><span class="candle-stick" aria-hidden="true"></span>';
  button.addEventListener("click", () => {
    if (button.disabled || transitionStarted) return;
    button.disabled = true;
    button.classList.add("is-out");
    button.setAttribute("aria-label", `الشمعة ${formatNumber(index)} مطفأة`);
    candlesLeft -= 1;
    updateCandleCounter();
    if (candlesLeft === 0) {
      window.setTimeout(showBirthdayWish, reducedMotion.matches ? 100 : 700);
    }
  });
  return button;
}

function showBirthdayWish() {
  if (transitionStarted) return;
  transitionStarted = true;
  cakeScene.classList.add("is-leaving");
  const fadeTime = reducedMotion.matches ? 0 : 550;
  window.setTimeout(() => {
    cakeScene.hidden = true;
    wishScene.hidden = false;
    requestAnimationFrame(() => wishScene.classList.add("is-visible"));
    window.setTimeout(showMessage, reducedMotion.matches ? 450 : 1900);
  }, fadeTime);
}

function showMessage() {
  wishScene.classList.remove("is-visible");
  const fadeTime = reducedMotion.matches ? 0 : 400;
  window.setTimeout(() => {
    wishScene.hidden = true;
    messageScene.hidden = false;
    requestAnimationFrame(() => messageScene.classList.add("is-visible"));
    window.scrollTo(0, 0);
    startTyping();
  }, fadeTime);
}

function startTyping() {
  if (typingStarted) return;
  typingStarted = true;
  const message = String(CONFIG.message || "");
  const characters = typeof Intl.Segmenter === "function"
    ? Array.from(new Intl.Segmenter("ar", { granularity: "grapheme" }).segment(message), (part) => part.segment)
    : Array.from(message);
  if (reducedMotion.matches || characters.length === 0) {
    typedMessage.textContent = characters.join("");
    finishTyping();
    return;
  }
  let index = 0;
  const timer = window.setInterval(() => {
    typedMessage.textContent += characters[index];
    index += 1;
    if (index === characters.length) {
      window.clearInterval(timer);
      finishTyping();
    }
  }, 18);
}

function finishTyping() {
  typingCursor.classList.add("is-done");
  document.getElementById("musicSection").hidden = CONFIG.songs.length === 0;
  document.getElementById("stats").hidden = false;
  document.getElementById("gallerySection").hidden = CONFIG.photos.length === 0;
  document.getElementById("envelopeSection").hidden = CONFIG.reasons.length === 0;
  document.getElementById("signature").hidden = !String(CONFIG.yourName || "").trim();
  document.getElementById("replaySection").hidden = false;
  requestAnimationFrame(() => {
    document.querySelectorAll(".reveal:not([hidden])").forEach((element) => {
      element.classList.add("is-visible");
    });
  });
}

function getTodayUtc() {
  const now = new Date();
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
}

function daysTogether() {
  const [year, month, day] = CONFIG.relationshipStart.split("-").map(Number);
  return Math.max(0, Math.round((getTodayUtc() - Date.UTC(year, month - 1, day)) / 86400000));
}

function buildGallery() {
  const track = document.getElementById("galleryTrack");
  CONFIG.photos.forEach((source, index) => {
    const figure = document.createElement("figure");
    figure.className = "photo-card";
    const image = document.createElement("img");
    image.src = source;
    image.alt = `صورة ${formatNumber(index + 1)} من المعرض`;
    image.width = 900;
    image.height = 900;
    image.loading = "lazy";
    const caption = document.createElement("figcaption");
    const number = document.createElement("span");
    number.className = "photo-number";
    number.textContent = `${formatNumber(index + 1)} / ${formatNumber(CONFIG.photos.length)}`;
    const description = document.createElement("span");
    description.className = "photo-description";
    description.textContent = CONFIG.photoCaptions[index] || "";
    caption.append(number, description);
    figure.append(image, caption);
    track.append(figure);
  });
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60);
  return `${formatNumber(minutes)}:${formatNumber(remainder).padStart(2, "0")}`;
}

function updateMusicButton() {
  const playing = !musicAudio.paused;
  document.getElementById("musicPlayIcon").textContent = playing ? "❚❚" : "▶";
  musicPlay.setAttribute("aria-label", playing ? "إيقاف الأغنية مؤقتًا" : "تشغيل الأغنية");
  document.querySelector(".music-disc").classList.toggle("is-playing", playing);
}

function playSelectedSong() {
  const playRequest = musicAudio.play();
  if (playRequest && typeof playRequest.catch === "function") {
    playRequest.catch(() => {
      document.getElementById("musicStatus").textContent = "الأغنية ما اشتغلتش؛ جرّبي تضغطي تشغيل مرة تانية.";
      updateMusicButton();
    });
  }
}

function selectSong(index, startPlaying = false) {
  const song = CONFIG.songs[index];
  if (!song) return;
  musicAudio.pause();
  musicAudio.src = song.src;
  musicAudio.load();
  document.getElementById("nowPlaying").textContent = `${song.title} — ${song.artist}`;
  document.getElementById("musicStatus").textContent = "";
  document.getElementById("musicCurrentTime").textContent = "0:00";
  document.getElementById("musicDuration").textContent = "--:--";
  musicProgress.value = "0";
  document.querySelectorAll(".song-choice").forEach((button) => {
    button.setAttribute("aria-pressed", String(Number(button.dataset.song) === index));
  });
  updateMusicButton();
  if (startPlaying) playSelectedSong();
}

function buildMusic() {
  const choices = document.getElementById("songChoices");
  CONFIG.songs.forEach((song, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "song-choice";
    button.dataset.song = String(index);
    button.setAttribute("aria-pressed", String(index === 0));
    const title = document.createElement("strong");
    title.textContent = song.title;
    const artist = document.createElement("span");
    artist.textContent = song.artist;
    button.append(title, artist);
    button.addEventListener("click", () => selectSong(index, true));
    choices.append(button);
  });
  if (CONFIG.songs.length > 0) {
    const firstSong = CONFIG.songs[0];
    document.getElementById("nowPlaying").textContent = `${firstSong.title} — ${firstSong.artist}`;
  }
}

function buildReasons() {
  CONFIG.reasons.forEach((reason) => {
    const card = document.createElement("article");
    card.className = "reason-card";
    const heading = document.createElement("h4");
    heading.textContent = reason.title;
    const text = document.createElement("p");
    text.textContent = reason.text;
    card.append(heading, text);
    reasonsPanel.append(card);
  });
}

function resetExperience() {
  if (CONFIG.songs.length > 0) selectSong(0);
  else musicAudio.pause();
  document.getElementById("musicStatus").textContent = "";
  reasonsPanel.hidden = true;
  envelopeButton.setAttribute("aria-expanded", "false");
  document.getElementById("envelopeButtonText").textContent = "افتحي الظرف";
  document.querySelectorAll(".reveal").forEach((element) => {
    element.classList.remove("is-visible");
    element.hidden = true;
  });
  typedMessage.textContent = "";
  typingCursor.classList.remove("is-done");
  messageScene.classList.remove("is-visible");
  messageScene.hidden = true;
  wishScene.classList.remove("is-visible");
  wishScene.hidden = true;
  cakeScene.hidden = false;
  cakeScene.classList.remove("is-leaving");
  candlesLeft = Math.max(0, Math.trunc(Number(CONFIG.candles) || 0));
  candlesContainer.replaceChildren();
  for (let index = 1; index <= candlesLeft; index += 1) {
    candlesContainer.append(makeCandle(index));
  }
  updateCandleCounter();
  transitionStarted = false;
  typingStarted = false;
  window.scrollTo(0, 0);
  if (candlesLeft === 0) showBirthdayWish();
}

musicPlay.addEventListener("click", () => {
  if (!musicAudio.getAttribute("src")) selectSong(0, true);
  else if (musicAudio.paused) playSelectedSong();
  else musicAudio.pause();
});
musicAudio.addEventListener("play", updateMusicButton);
musicAudio.addEventListener("pause", updateMusicButton);
musicAudio.addEventListener("ended", () => {
  musicAudio.currentTime = 0;
  updateMusicButton();
});
musicAudio.addEventListener("loadedmetadata", () => {
  document.getElementById("musicDuration").textContent = formatTime(musicAudio.duration);
});
musicAudio.addEventListener("timeupdate", () => {
  document.getElementById("musicCurrentTime").textContent = formatTime(musicAudio.currentTime);
  musicProgress.value = String(Number.isFinite(musicAudio.duration) && musicAudio.duration > 0
    ? (musicAudio.currentTime / musicAudio.duration) * 100
    : 0);
});
musicAudio.addEventListener("error", () => {
  document.getElementById("musicStatus").textContent = "تعذّر تشغيل الأغنية. اتأكدي إن ملفّات الصوت في مجلد الصور.";
});
musicProgress.addEventListener("input", () => {
  if (Number.isFinite(musicAudio.duration) && musicAudio.duration > 0) {
    musicAudio.currentTime = (Number(musicProgress.value) / 100) * musicAudio.duration;
  }
});
envelopeButton.addEventListener("click", () => {
  const opening = reasonsPanel.hidden;
  reasonsPanel.hidden = !opening;
  envelopeButton.setAttribute("aria-expanded", String(opening));
  document.getElementById("envelopeButtonText").textContent = opening ? "اقفلي الظرف" : "افتحي الظرف";
});
document.getElementById("replayButton").addEventListener("click", resetExperience);

document.title = `عيد ميلاد سعيد يا ${CONFIG.herName}`;
document.getElementById("cakeTitle").textContent = `عيد ميلاد سعيد يا ${CONFIG.petName}`;
document.getElementById("wishText").textContent = `عيد ميلاد سعيد يا ${CONFIG.petName}`;
document.getElementById("messageName").textContent = CONFIG.herName;
document.getElementById("screenReaderMessage").textContent = CONFIG.message;
document.getElementById("togetherDays").textContent = `بقالنا مع بعض ${formatNumber(daysTogether())} يوم`;
document.getElementById("signature").textContent = `— من ${CONFIG.yourName}`;

for (let index = 1; index <= candlesLeft; index += 1) {
  candlesContainer.append(makeCandle(index));
}
updateCandleCounter();
buildGallery();
buildMusic();
buildReasons();
if (candlesLeft === 0) showBirthdayWish();

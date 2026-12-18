const gallery = document.querySelector(".gallery");
const controls = document.querySelector(".controls");
const adult = document.querySelector("#adult");
const young = document.querySelector("#young");
const label = document.querySelector("#age-label");
const caption = document.querySelector(".caption");
const statusText = document.querySelector("#status");
const play = document.querySelector("#play");
const movie = document.querySelector("#movie");
const video = movie.querySelector("video");
const note = document.querySelector("#film-note");
const copy = document.querySelector("#copy");
const message = document.querySelector("#message");
const names = {cat: "橘白猫", dog: "金毛犬"};
const ages = {1: "一个月", 2: "两个月", 5: "五个月"};

let current = {pet: "cat", age: "2"};
let requested = current;
let noticeTimer;

function notify(text) {
  clearTimeout(noticeTimer);
  message.textContent = text;
  noticeTimer = setTimeout(() => { message.textContent = ""; }, 3500);
}

function updateButtons(selection) {
  for (const button of controls.querySelectorAll("button")) {
    const active = button.dataset.pet === selection.pet || button.dataset.age === selection.age;
    button.setAttribute("aria-pressed", String(active));
  }
}

function preload(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img.src);
    img.onerror = reject;
    img.src = url;
  });
}

// Keep the current pair together until both new images have loaded.
async function showPair(selection) {
  requested = selection;
  updateButtons(selection);
  gallery.setAttribute("aria-busy", "true");
  caption.textContent = "正在加载样片…";
  const {pet, age} = selection;
  try {
    const pair = await Promise.all([preload("assets/" + pet + ".jpg"), preload("assets/" + pet + age + ".png")]);
    if (selection !== requested) return;
    adult.src = pair[0];
    adult.alt = "成年的" + names[pet];
    young.src = pair[1];
    young.alt = "AI 想象的" + ages[age] + "大的" + names[pet];
    label.textContent = ages[age] + "的它";
    statusText.textContent = names[pet] + "，现在和" + ages[age] + "的 AI 样片";
    current = selection;
  } catch {
    if (selection !== requested) return;
    requested = current;
    updateButtons(current);
    notify("样片未能加载，请检查网络后重试");
  } finally {
    if (requested === selection || requested === current) {
      gallery.removeAttribute("aria-busy");
      caption.textContent = "AI 生成样片 · 可切换猫狗和月龄";
    }
  }
}

controls.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button || button.getAttribute("aria-pressed") === "true") return;
  showPair({...requested, ...button.dataset});
});
for (const link of document.querySelectorAll("[data-month]")) {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showPair({pet: "cat", age: link.dataset.month});
    controls.querySelector('[data-pet="cat"]').focus({preventScroll: true});
    document.querySelector("#samples").scrollIntoView({block: "center"});
  });
}
controls.hidden = false;
document.querySelector(".interactive").hidden = false;

play.addEventListener("click", () => {
  const {pet} = requested;
  const source = "assets/" + pet + ".mp4";
  if (!movie.showModal) {
    location.href = source;
    return;
  }
  note.textContent = "";
  document.querySelector("#movie-title").textContent = names[pet] + " · AI 短片";
  video.src = source;
  movie.showModal();
  video.play().catch(() => {
    if (movie.open && !video.error) note.textContent = "请点播放键观看短片";
  });
});
video.addEventListener("error", () => {
  if (movie.open) note.textContent = "短片加载失败，请稍后重试";
});
document.querySelector("#close").addEventListener("click", () => movie.close());
movie.addEventListener("click", event => {
  if (event.target !== movie) return;
  const bounds = movie.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) movie.close();
});
movie.addEventListener("close", () => {
  video.pause();
  video.removeAttribute("src");
  video.load();
});
play.hidden = false;

copy.addEventListener("click", async () => {
  const url = document.querySelector('link[rel="canonical"]').href;
  try {
    await navigator.clipboard.writeText(url);
    notify("介绍页链接已复制");
  } catch {
    window.prompt("请长按或选中链接复制", url);
  }
});
copy.hidden = false;

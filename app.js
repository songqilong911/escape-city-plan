const memories = [
  {
    id: "sea-zhoushan",
    title: "去舟山看一场很晚的海",
    date: "2026.04.12",
    place: "舟山",
    type: "海边",
    people: ["阿宋", "小周", "Momo", "Echo"],
    tags: ["临时起意", "海风", "夜聊"],
    mood: "像一场蓝调色的片尾长镜头",
    story: "原本只是周五晚上随口一句想看海，结果两小时后大家已经在路上。到达时天快黑了，便利店的热饮、空荡的码头、车里循环的歌，像一部没有剧本的公路片。",
    quote: "下次别计划太久，计划久了就不像逃离了。",
    cost: "人均 420",
    bg: "linear-gradient(135deg, rgba(8, 14, 16, .72), rgba(71, 111, 136, .48)), url('./assets/hero-road-movie-v2.png')"
  },
  {
    id: "anji-bamboo",
    title: "安吉山里过一个慢周末",
    date: "2026.03.23",
    place: "安吉",
    type: "山野",
    people: ["阿宋", "小雨", "老韩"],
    tags: ["山路", "民宿", "发呆"],
    mood: "没有安排的下午最像电影空镜",
    story: "大家把手机丢在客厅充电，坐在院子里听风吹竹叶。有人睡着，有人修照片，有人认真研究晚上吃什么。那天没有宏大的风景，只有生活突然降噪。",
    quote: "我们今天最大的任务，就是不要有任务。",
    cost: "人均 680",
    bg: "linear-gradient(135deg, rgba(18, 33, 28, .76), rgba(217, 154, 61, .34)), url('./assets/hero-road-movie-v2.png')"
  },
  {
    id: "suzhou-old-town",
    title: "苏州小巷里的散步计划",
    date: "2026.02.16",
    place: "苏州",
    type: "古镇",
    people: ["阿宋", "Echo", "小周"],
    tags: ["胶片", "咖啡", "小巷"],
    mood: "走得很慢，像一段低声旁白",
    story: "没有赶景点，只沿着河边一条路走到底。桥、白墙、咖啡店、雨后的石板路，大家轮流拍照，最后发现最喜欢的是一张没对焦的合照。",
    quote: "模糊一点也好，像真的回忆。",
    cost: "人均 260",
    bg: "linear-gradient(135deg, rgba(87, 49, 30, .72), rgba(214, 111, 61, .38)), url('./assets/hero-road-movie-v2.png')"
  },
  {
    id: "nanjing-night",
    title: "南京夜游和凌晨鸭血粉丝汤",
    date: "2026.01.05",
    place: "南京",
    type: "夜游",
    people: ["阿宋", "Momo", "老韩", "小雨"],
    tags: ["夜路", "宵夜", "城市"],
    mood: "霓虹没有让夜晚变亮，只是让它更像回忆",
    story: "这次没有离开城市太远，只是换了一个城市过夜。凌晨的街道很安静，热汤上来的时候，大家突然都不说话，只顾低头吃，像电影里没人舍得剪掉的一幕。",
    quote: "有时候逃离城市，是逃去另一个城市。",
    cost: "人均 350",
    bg: "linear-gradient(135deg, rgba(7, 10, 10, .76), rgba(71, 111, 136, .48)), url('./assets/hero-road-movie-v2.png')"
  }
];

const friends = [
  { name: "阿宋", role: "记录者 / 发起人", count: 4, color: "#2f6b4f" },
  { name: "小周", role: "路线规划 / 拍立得", count: 2, color: "#3f6f8f" },
  { name: "Momo", role: "气氛组 / 歌单管理员", count: 2, color: "#d47842" },
  { name: "Echo", role: "摄影 / 慢散步专家", count: 2, color: "#7a5b9a" },
  { name: "小雨", role: "民宿挑选 / 甜品雷达", count: 2, color: "#ba6b82" },
  { name: "老韩", role: "司机 / 宵夜判断", count: 2, color: "#6b6a35" }
];

const memoryGrid = document.querySelector(".memory-grid");
const timeline = document.querySelector(".timeline");
const friendsGrid = document.querySelector(".friends-grid");
const drawer = document.querySelector(".drawer");
const drawerContent = document.querySelector(".drawer-content");
const dialog = document.querySelector("[data-add-dialog]");
const siteHeader = document.querySelector(".site-header");
const menuButton = document.querySelector("[data-menu-toggle]");
const mobileNav = document.querySelector("[data-mobile-nav]");
const sceneLinks = Array.from(document.querySelectorAll("[data-scene-link]"));
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canUseHoverEffects = window.matchMedia("(hover: hover)").matches;
let cursorFrame = 0;
let lastPointer = { x: window.innerWidth / 2, y: window.innerHeight * 0.45 };

function renderStats() {
  const places = new Set(memories.map((item) => item.place));
  document.querySelector('[data-stat="trips"]').textContent = memories.length;
  document.querySelector('[data-stat="places"]').textContent = places.size;
  document.querySelector('[data-stat="friends"]').textContent = friends.length;
}

function tagHtml(tags) {
  return tags.map((tag) => `<span>${tag}</span>`).join("");
}

function renderMemories(filter = "全部") {
  const visible = filter === "全部" ? memories : memories.filter((item) => item.type === filter);
  memoryGrid.innerHTML = visible
    .map(
      (item) => `
        <article class="memory-card reveal">
          <div class="memory-photo" style="--photo-bg: ${item.bg}">
            <span>${item.type}</span>
          </div>
          <div class="memory-body">
            <div class="memory-meta">
              <span>${item.date}</span>
              <span>${item.place}</span>
            </div>
            <h3>${item.title}</h3>
            <p>${item.mood}</p>
            <div class="tag-list">${tagHtml(item.tags)}</div>
            <button class="read-button" type="button" data-memory="${item.id}">打开这段回忆</button>
          </div>
        </article>
      `
    )
    .join("");
  observeReveals();
}

function renderTimeline() {
  timeline.innerHTML = memories
    .map(
      (item) => `
        <article class="timeline-item reveal">
          <strong>${item.title}</strong>
          <span>${item.date} / ${item.place} / ${item.people.join("、")}</span>
        </article>
      `
    )
    .join("");
}

function renderFriends() {
  friendsGrid.innerHTML = friends
    .map(
      (friend) => `
        <article class="friend-card reveal">
          <div class="avatar" style="--avatar-bg: ${friend.color}">${friend.name.slice(0, 1)}</div>
          <h3>${friend.name}</h3>
          <p>${friend.role}</p>
          <strong>参加 ${friend.count} 次</strong>
        </article>
      `
    )
    .join("");
}

function openDrawer(id) {
  const item = memories.find((memory) => memory.id === id);
  if (!item) return;

  drawerContent.innerHTML = `
    <div class="drawer-hero" style="--photo-bg: ${item.bg}">
      <div>
        <p class="eyebrow">${item.date} / ${item.place}</p>
        <h2>${item.title}</h2>
      </div>
    </div>
    <div class="drawer-inner">
      <div class="drawer-meta">
        ${tagHtml(item.tags)}
        <span>${item.cost}</span>
      </div>
      <div class="story-block">
        <h3>这次发生了什么</h3>
        <p>${item.story}</p>
      </div>
      <div class="story-block">
        <h3>同行的人</h3>
        <p>${item.people.join("、")}</p>
      </div>
      <div class="story-block">
        <h3>本次语录</h3>
        <p>${item.quote}</p>
      </div>
    </div>
  `;
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("drawer-open");
}

function closeDrawer() {
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("drawer-open");
}

function closeMobileNav() {
  mobileNav.classList.remove("is-open");
  mobileNav.setAttribute("aria-hidden", "true");
  menuButton.setAttribute("aria-expanded", "false");
}

function toggleMobileNav() {
  const isOpen = mobileNav.classList.toggle("is-open");
  mobileNav.setAttribute("aria-hidden", String(!isOpen));
  menuButton.setAttribute("aria-expanded", String(isOpen));
}

const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -40px 0px" }
    )
  : null;

function observeReveals() {
  document.querySelectorAll(".reveal:not(.in-view)").forEach((element) => {
    if (revealObserver) {
      revealObserver.observe(element);
    } else {
      element.classList.add("in-view");
    }
  });
}

function updateCursorLight(event) {
  if (prefersReducedMotion || !canUseHoverEffects) return;
  lastPointer = { x: event.clientX, y: event.clientY };
  if (cursorFrame) return;
  cursorFrame = requestAnimationFrame(() => {
    document.documentElement.style.setProperty("--cursor-x", `${lastPointer.x}px`);
    document.documentElement.style.setProperty("--cursor-y", `${lastPointer.y}px`);
    cursorFrame = 0;
  });
}

function updateChrome() {
  siteHeader.classList.toggle("is-scrolled", window.scrollY > 28);
  const sections = ["top", "memories", "timeline", "map", "friends"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const active = sections.reduce((current, section) => {
    const rect = section.getBoundingClientRect();
    return rect.top <= window.innerHeight * 0.42 ? section.id : current;
  }, "top");
  sceneLinks.forEach((link) => {
    link.classList.toggle("is-active", link.dataset.sceneLink === active);
  });
}

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.is-active").classList.remove("is-active");
    button.classList.add("is-active");
    renderMemories(button.dataset.filter);
  });
});

document.addEventListener("click", (event) => {
  const memoryButton = event.target.closest("[data-memory]");
  if (memoryButton) {
    openDrawer(memoryButton.dataset.memory);
  }

  if (event.target.matches("[data-close-drawer]") || event.target === drawer) {
    closeDrawer();
  }

  if (event.target.closest("[data-menu-toggle]")) {
    toggleMobileNav();
  }

  if (event.target.closest(".mobile-nav a")) {
    closeMobileNav();
  }

  if (event.target.closest("[data-open-add-mobile]")) {
    closeMobileNav();
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    }
  }

  const pin = event.target.closest("[data-place]");
  if (pin) {
    const matched = memories.find((item) => item.place === pin.dataset.place);
    if (matched) openDrawer(matched.id);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeDrawer();
    closeMobileNav();
  }
});

document.addEventListener("pointermove", updateCursorLight, { passive: true });
document.addEventListener("scroll", updateChrome, { passive: true });

document.querySelector("[data-open-add]").addEventListener("click", () => {
  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  }
});

renderStats();
renderMemories();
renderTimeline();
renderFriends();
observeReveals();
updateChrome();

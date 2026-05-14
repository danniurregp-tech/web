const adviceList = [
  "午后 2 点移动到窗边，给叶片 20 分钟柔光。",
  "今天空气偏干，建议在盆栽旁放一小杯水增加湿度。",
  "土壤状态良好，暂时不要浇水，让根系自由呼吸。",
  "适合拍摄成长照片，记录它本周新长出的叶尖。",
  "今晚可以打开低亮度绿光模式，营造睡前森林感。"
];

const appMessages = [
  "你的“青柠小森林”今天状态很好，适合拍一张成长照片。",
  "AI 发现它最近更喜欢散射光，别让阳光直晒太久。",
  "成长日志已更新：它比上周更挺拔了一点点。",
  "今天的桌面能量值 +12%，植物陪伴任务完成。"
];

const names = {
  "元气打工人": ["青柠小森林", "键盘旁的充电苗", "早八精神叶"],
  "安静观察员": ["雾岛苔苔", "窗边小侦探", "慢半拍绿洲"],
  "夜猫陪伴者": ["月光小芽", "凌晨守夜叶", "星星苔藓舱"],
  "好运招财苗": ["发财小山丘", "好运绿元宝", "锦鲤叶子铺"]
};

const colorLabels = {
  terracotta: "日落陶土",
  matcha: "抹茶奶绿",
  blueberry: "蓝莓雾紫",
  charcoal: "炭黑科技"
};

const adviceButton = document.querySelector("#adviceButton");
const randomizeButton = document.querySelector("#randomizeButton");
const aiAdvice = document.querySelector("#aiAdvice");
const appMessage = document.querySelector("#appMessage");
const moistureValue = document.querySelector("#moistureValue");
const lightValue = document.querySelector("#lightValue");
const moodValue = document.querySelector("#moodValue");
const personalitySelect = document.querySelector("#personalitySelect");
const colorSelect = document.querySelector("#colorSelect");
const sceneSelect = document.querySelector("#sceneSelect");
const plantName = document.querySelector("#plantName");
const plantDescription = document.querySelector("#plantDescription");

let adviceIndex = 0;

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function updateSensors() {
  const moisture = 54 + Math.floor(Math.random() * 36);
  const light = 58 + Math.floor(Math.random() * 34);
  const moods = ["元气", "放松", "专注", "冒泡", "闪闪"];
  moistureValue.textContent = `${moisture}%`;
  lightValue.textContent = `${light}%`;
  moodValue.textContent = pick(moods);
  moistureValue.nextElementSibling.firstElementChild.style.setProperty("--value", `${moisture}%`);
  lightValue.nextElementSibling.firstElementChild.style.setProperty("--value", `${light}%`);
  moodValue.nextElementSibling.firstElementChild.style.setProperty("--value", `${60 + Math.floor(Math.random() * 35)}%`);
}

function updateCustomizer() {
  const personality = personalitySelect.value;
  const color = colorSelect.value;
  const scene = sceneSelect.value;
  plantName.textContent = pick(names[personality]);
  plantDescription.textContent = `一盆适合${scene}的${personality}，${colorLabels[color]}盆器让空间更有记忆点。`;
  document.body.classList.remove("matcha", "blueberry", "charcoal");
  if (color !== "terracotta") {
    document.body.classList.add(color);
  }
}

function refreshAdvice() {
  adviceIndex = (adviceIndex + 1) % adviceList.length;
  aiAdvice.textContent = adviceList[adviceIndex];
  appMessage.textContent = pick(appMessages);
  updateSensors();
}

adviceButton.addEventListener("click", refreshAdvice);
randomizeButton.addEventListener("click", () => {
  personalitySelect.selectedIndex = Math.floor(Math.random() * personalitySelect.options.length);
  colorSelect.selectedIndex = Math.floor(Math.random() * colorSelect.options.length);
  sceneSelect.selectedIndex = Math.floor(Math.random() * sceneSelect.options.length);
  updateCustomizer();
  refreshAdvice();
  document.querySelector("#custom").scrollIntoView({ behavior: "smooth", block: "start" });
});

[personalitySelect, colorSelect, sceneSelect].forEach((select) => {
  select.addEventListener("change", updateCustomizer);
});

updateCustomizer();

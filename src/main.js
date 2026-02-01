import cardTemplate from "./activity-card-template";

const activityCardContainer = document.getElementById(
  "activity-card_container",
);
const activityNav = document.getElementById("activity-nav");

let activityData = null;
const TIMEFRAME_LABEL = {
  daily: "Yesterday",
  weekly: "Last Week",
  monthly: "Last Month",
};

document.addEventListener("DOMContentLoaded", () => initDashboard());

async function initDashboard() {
  try {
    const res = await fetch("./data.json");
    if (!res.ok) {
      throw new Error("failed to fetch data");
    }
    activityData = await res.json();
    updateActivity("daily");
  } catch (error) {
    console.log(error);
    activityCardContainer.innerText = "Failed to load data";
  }
}

function updateActivity(timeframes) {
  if (!activityData) {
    activityCardContainer.innerText = "No Data Found!";
    return;
  }

  const cardsHTML = activityData
    .map((activity) => {
      return cardTemplate({
        slug: activity.title.toLowerCase().replace(/\s+/g, "-"),
        title: activity.title,
        label: TIMEFRAME_LABEL[timeframes],
        current: activity.timeframes[timeframes].current,
        previous: activity.timeframes[timeframes].previous,
      });
    })
    .join(" ");
  activityCardContainer.innerHTML = cardsHTML;
}

activityNav.addEventListener("click", (e) => {
  const clickBtn = e.target.closest("button");
  if (!clickBtn || clickBtn.classList.contains("active")) {
    return;
  }
  document
    .querySelectorAll(".card-profile__nav .active")
    .forEach((elm) => elm.classList.remove("active"));

  clickBtn.classList.add("active");

  const timeframes = clickBtn.dataset.timeframe;
  updateActivity(timeframes);
});

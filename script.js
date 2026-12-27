const exploreBtn = document.getElementById("exploreBtn");

const storySection = document.getElementById("our-story");

// Explore button
exploreBtn.addEventListener("click", function () {
  storySection.scrollIntoView({
    behavior: "smooth",
  });
});

// Make sure only one video plays at a time
const videos = document.querySelectorAll(".video-card video");

videos.forEach(function (video) {
  video.addEventListener("play", function () {
    videos.forEach(function (otherVideo) {
      if (otherVideo !== video) {
        otherVideo.pause();
      }
    });
  });
});
// Open Anniversary Letter
const openLetterBtn = document.getElementById("openLetterBtn");
const letterPaper = document.getElementById("letterPaper");

openLetterBtn.addEventListener("click", function () {
  letterPaper.classList.toggle("show");

  if (letterPaper.classList.contains("show")) {
    openLetterBtn.textContent = "Close My Letter ♡";

    letterPaper.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  } else {
    openLetterBtn.textContent = "Open My Letter ♡";
  }
});

// Relationship Time Counter

const relationshipStart = new Date(2026, 3, 7, 0, 0, 0);

function updateRelationshipCounter() {
  const now = new Date();

  let difference = Math.max(0, now.getTime() - relationshipStart.getTime());

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));

  difference %= 1000 * 60 * 60 * 24;

  const hours = Math.floor(difference / (1000 * 60 * 60));

  difference %= 1000 * 60 * 60;

  const minutes = Math.floor(difference / (1000 * 60));

  const seconds = Math.floor((difference % (1000 * 60)) / 1000);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
}

updateRelationshipCounter();

setInterval(updateRelationshipCounter, 1000);

const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseMessage = document.getElementById("surpriseMessage");

surpriseBtn.addEventListener("click", function () {
  surpriseMessage.classList.toggle("show");

  if (surpriseMessage.classList.contains("show")) {
    surpriseBtn.textContent = "Close Surprise ♡";
  } else {
    surpriseBtn.textContent = "Unlock Your Surprise ♡";
  }
});

const members = document.querySelectorAll(".member");
const timeline = document.querySelector(".timeline");

members.forEach((member, index) => {
  member.classList.add(index % 2 === 0 ? "left" : "right");
});

function updateTimeline() {
  const rect = timeline.getBoundingClientRect();
  const progress = Math.max(
    0,
    Math.min(1, (window.innerHeight * 0.65 - rect.top) / rect.height),
  );

  timeline.style.setProperty("--line", progress);

  members.forEach((member) => {
    const position = member.offsetTop / timeline.offsetHeight;

    if (progress >= position + 0.04) {
      member.classList.add("show");
    } else {
      member.classList.remove("show");
    }
  });
}

window.addEventListener("scroll", updateTimeline);
window.addEventListener("resize", updateTimeline);
updateTimeline();

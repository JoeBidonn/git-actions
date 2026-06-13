const missions = [
  "Change the robot emoji.",
  "Change the title.",
  "Change the background.",
  "Add your name.",
  "Add one new mission.",
  "Push and watch GitHub Actions run."
];

document.querySelector("#btn").addEventListener("click", () => {
  const mission = missions[Math.floor(Math.random() * missions.length)];
  document.querySelector("#mission").textContent = mission;
});

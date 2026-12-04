const controls = document.querySelector(".demo-control");
const imbalance = document.querySelector("#imbalance");
const ratioLabel = document.querySelector("#imbalance-value");
const chart = document.querySelector("#tail-chart");
const tailLabel = document.querySelector("#tail-count");
const bars = chart.querySelectorAll("span");
const headCount = 500;

function updateDistribution() {
  const ratio = Number(imbalance.value);
  const tailCount = Math.round(headCount / ratio);
  for (const [index, bar] of bars.entries()) {
    const position = index / (bars.length - 1);
    const percentage = 100 * ratio ** -position;
    bar.style.setProperty("--bar", percentage + "%");
  }
  ratioLabel.value = ratio + ":1";
  const tailExamples = tailCount + (tailCount === 1 ? " example" : " examples");
  tailLabel.textContent = tailExamples;
  imbalance.setAttribute("aria-valuetext", ratio + " to 1");
  chart.setAttribute("aria-label", "Illustrative class distribution. The most frequent class has 500 examples and the least frequent has " + tailExamples + ".");
}

controls.hidden = false;
imbalance.addEventListener("input", updateDistribution);
updateDistribution();

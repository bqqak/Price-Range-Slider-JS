const minSlider = document.querySelector(".range-min");
const maxSlider = document.querySelector(".range-max");
const rangeTrack = document.querySelector(".range-wrap");
const minLabel = document.querySelector("#minVal");
const maxLabel = document.querySelector("#maxVal");
const minGap = 100;

const inputMin = document.querySelector(".min-price");
const inputMax = document.querySelector(".max-price");
// Лучше создавать функцию и потом ее добавлять в Listener
// Используй querySelector для одиночных элементов

inputMin.addEventListener("change", () => {
  const valMin = inputMin.value;
  minSlider.value = valMin;
  updateUI();
});
inputMax.addEventListener("change", () => {
    const valMax = inputMax.value;
    maxSlider.value = valMax;
    updateUI();
})
function updateUI() {
  const min = parseInt(minSlider.value, 10);
  const max = parseInt(maxSlider.value, 10);


  minLabel.textContent = `$${min}`;
    maxLabel.textContent = `$${max}`;
    setTrackFill(min, max);
  
}

function setTrackFill(min, max) {
    
  const lo = parseInt(minSlider.min, 10);
  const hi = parseInt(minSlider.max, 10);
  const start = ((min - lo) / (hi - lo)) * 100;
  const end = ((max - lo) / (hi - lo)) * 100;
  const gradient = `linear-gradient(90deg,
        #ccc 0%,
        #ccc ${start}%,
        rgb(40, 80, 150) ${start}%,
        rgb(40, 80, 150) ${end}%,
        #ccc ${end}%,
        #ccc 100%)`;
  rangeTrack.style.background = gradient;
}
function handleMin() {
  const min = parseInt(minSlider.value, 10);
  const max = parseInt(maxSlider.value, 10);
  if (min > max - minGap) {
    minSlider.value = max - minGap; // стоп на зазоре, не двигаем правый ползунок
  }
  updateUI();
}

function handleMax() {
  const min = parseInt(minSlider.value, 10);
  const max = parseInt(maxSlider.value, 10);
  if (max < min + minGap) {
    maxSlider.value = min + minGap; // стоп на зазоре, не двигаем левый ползунок
  }
  updateUI();
}

minSlider.addEventListener("change", handleMin);
maxSlider.addEventListener("change", handleMax);

updateUI();

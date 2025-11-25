fetch("simulation.html")
  .then(res => res.text())
  .then(data => {
    document.getElementById("simulation").innerHTML = data;
  });

// ステップ1: エリア選択
const areaOptions = document.querySelectorAll('.area-option');
const step2 = document.getElementById('step2');
let selectedArea = null;

areaOptions.forEach(option => {
  option.addEventListener('click', () => {
    areaOptions.forEach(o => o.classList.remove('selected'));
    option.classList.add('selected');
    selectedArea = option.dataset.area;

    // ステップ2を有効化
    step2.classList.add('active');

    updateSelectionDisplay();
  });
});



// ステップ2: 人数選択
const peopleSelect = document.getElementById('people');
document.getElementById('minus').addEventListener('click', () => {
  let val = parseInt(peopleSelect.value);
  if (val > 1) peopleSelect.value = val - 1;
  updateSelectionDisplay();
});

document.getElementById('plus').addEventListener('click', () => {
  let val = parseInt(peopleSelect.value);
  if (val < 10) peopleSelect.value = val + 1;
  updateSelectionDisplay();
});

peopleSelect.addEventListener('change', updateSelectionDisplay);

for (let i = 1; i <= 10; i++) {
  const option = document.createElement("option");
  option.value = i;
  option.textContent = i;
  peopleSelect.appendChild(option);
}


// 選択内容表示
const selectionDisplay = document.getElementById('selection-display');
function updateSelectionDisplay() {
  const people = peopleSelect.value;
  selectionDisplay.textContent = `エリア: ${selectedArea || '-'}、人数: ${people}`;
}


// シミュレーション計算
document.getElementById('simulate').addEventListener('click', () => {
  const people = parseInt(peopleSelect.value);
  if (!selectedArea) {
    alert('エリアを選択してください');
    return;
  }
  let price = 0;
  if (selectedArea === '東日本') price = people * 15000;
  else if (selectedArea === '西日本') price = people * 18000;

  document.getElementById('result').textContent = `¥${price.toLocaleString()}`;
});

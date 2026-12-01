const symptomSection = document.querySelector('#symptoms');
const symptomScore = symptomSection.querySelector('.symptom-score');

function updateSymptomScore() {
  const checkedCount = symptomSection.querySelectorAll('input[type="checkbox"]:checked').length;
  const scoreText = `チェック結果 ${checkedCount}点`;
  if (symptomScore.textContent !== scoreText) {
    symptomScore.textContent = scoreText;
  }
}

symptomSection.addEventListener('change', updateSymptomScore);
window.addEventListener('pageshow', updateSymptomScore);
updateSymptomScore();


// 체크리스트 항목 가져오기
const checklistItems = document.querySelectorAll('.prep-check');

// 진행률 표시 요소 가져오기
const progressText = document.getElementById('progress-text');
const progressFill = document.getElementById('progress-fill');

// 체크리스트 초기화 버튼
const checklistResetButton = document.getElementById('reset-checklist');

// 전체 체크리스트 항목 수
const totalItems = checklistItems.length;

// 진행률 업데이트 함수
function updateProgress() {
    const checkedItems = document.querySelectorAll(
        '.prep-check:checked'
    ).length;

    const percentage = (checkedItems / totalItems) * 100;

    progressText.textContent = `${checkedItems} / ${totalItems} 완료`;
    progressFill.style.width = `${percentage}%`;
}

// 체크박스를 누를 때마다 진행률 업데이트
checklistItems.forEach(item => {
    item.addEventListener('change', updateProgress);
});

// 체크리스트 초기화
checklistResetButton.addEventListener('click', () => {
    checklistItems.forEach(item => {
        item.checked = false;
    });

    updateProgress();
});

// 처음 화면의 진행률 표시
updateProgress();

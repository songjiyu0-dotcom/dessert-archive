
// 타이머에 필요한 요소 가져오기
const timerDisplay = document.getElementById('timer');
const minutesInput = document.getElementById('minutes');

const startButton = document.getElementById('start-btn');
const pauseButton = document.getElementById('pause-btn');
const resetButton = document.getElementById('reset-btn');

// 남은 시간 (초)
let remainingTime = 300;

// 타이머가 실행 중인지 확인
let timerInterval = null;

// 화면에 시간 표시하기
function updateDisplay() {
    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;

    timerDisplay.textContent =
        String(minutes).padStart(2, '0') + ':' +
        String(seconds).padStart(2, '0');
}

// 시작 버튼
startButton.addEventListener('click', () => {
    if (timerInterval !== null) {
        return;
    }

    timerInterval = setInterval(() => {
        if (remainingTime > 0) {
            remainingTime--;
            updateDisplay();
        } else {
            clearInterval(timerInterval);
            timerInterval = null;
            alert('베이킹 시간이 끝났습니다!');
        }
    }, 1000);
});

// 일시정지 버튼
pauseButton.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
});

// 초기화 버튼
resetButton.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;

    remainingTime = Number(minutesInput.value) * 60;
    updateDisplay();
});

// 시간 입력값이 바뀌면 타이머에 반영
minutesInput.addEventListener('change', () => {
    clearInterval(timerInterval);
    timerInterval = null;

    remainingTime = Number(minutesInput.value) * 60;
    updateDisplay();
});

// 처음 화면 표시
updateDisplay();


// 재료별 1컵 기준 무게 (그램)
// 1컵 = 약 240ml 기준의 참고값
const ingredientWeights = {
    flour: 120,
    sugar: 200,
    butter: 227,
    cocoa: 85,
    milk: 240
};

// HTML 요소 가져오기
const ingredientSelect = document.getElementById('ingredient');
const gramsInput = document.getElementById('grams');
const convertButton = document.getElementById('convert-btn');
const resultDisplay = document.getElementById('conversion-result');

// 변환 버튼 클릭 기능
convertButton.addEventListener('click', () => {
    const ingredient = ingredientSelect.value;
    const grams = Number(gramsInput.value);

    // 입력값 확인
    if (!gramsInput.value || !Number.isFinite(grams) || grams <= 0) {
        resultDisplay.textContent = '0보다 큰 무게를 입력해 주세요.';
        return;
    }

    // 재료별 1컵 기준 무게 가져오기
    const oneCupWeight = ingredientWeights[ingredient];

    // 컵 단위로 변환
    const cups = grams / oneCupWeight;

    // 결과 표시
    resultDisplay.innerHTML = `
        <p><strong>${grams}g</strong>은(는)</p>
        <h3>${cups.toFixed(2)} 컵</h3>
        <p>정도입니다.</p>
    `;
});

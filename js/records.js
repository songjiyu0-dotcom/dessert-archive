
// 저장된 베이킹 기록 불러오기
let bakingRecords = JSON.parse(
    localStorage.getItem('bakingRecords')
) || [];

// HTML 요소 가져오기
const recordForm = document.getElementById('record-form');
const recordList = document.getElementById('record-list');
const recordPhoto = document.getElementById('record-photo');
const photoPreview = document.getElementById('photo-preview');

// 사진 용량 줄이기
function compressImage(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = function(event) {
            const image = new Image();

            image.onload = function() {
                const canvas = document.createElement('canvas');
                const maxSize = 1000;

                let width = image.width;
                let height = image.height;

                if (width > maxSize || height > maxSize) {
                    const ratio = Math.min(
                        maxSize / width,
                        maxSize / height
                    );

                    width *= ratio;
                    height *= ratio;
                }

                canvas.width = width;
                canvas.height = height;

                const context = canvas.getContext('2d');
                context.fillStyle = '#FFFFFF';
                context.fillRect(0, 0, width, height);
                context.drawImage(image, 0, 0, width, height);

                resolve(canvas.toDataURL('image/jpeg', 0.75));
            };

            image.onerror = reject;
            image.src = event.target.result;
        };

        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

// 사진 선택 시 미리보기
recordPhoto.addEventListener('change', async function() {
    photoPreview.innerHTML = '';

    const file = recordPhoto.files[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
        alert('이미지 파일을 선택해 주세요.');
        recordPhoto.value = '';
        return;
    }

    try {
        const photoData = await compressImage(file);

        const previewImage = document.createElement('img');
        previewImage.src = photoData;
        previewImage.alt = '베이킹 사진 미리보기';

        photoPreview.appendChild(previewImage);
    } catch (error) {
        alert('사진을 불러오지 못했습니다.');
        recordPhoto.value = '';
    }
});

// 저장된 기록 화면에 표시하기
function displayRecords() {
    recordList.innerHTML = '';

    if (bakingRecords.length === 0) {
        recordList.innerHTML = '<p>아직 저장된 베이킹 기록이 없습니다.</p>';
        return;
    }

    bakingRecords.forEach((record) => {
        const recordCard = document.createElement('div');
        recordCard.className = 'record-card';

        const title = document.createElement('h3');
        title.textContent = record.name;
        recordCard.appendChild(title);

        if (record.photo) {
            const photo = document.createElement('img');
            photo.src = record.photo;
            photo.alt = record.name;
            photo.className = 'record-photo-image';
            recordCard.appendChild(photo);
        }

        const date = document.createElement('p');
        date.textContent = `만든 날짜: ${record.date}`;
        recordCard.appendChild(date);

        const stars = document.createElement('p');
        stars.className = 'record-stars';
        stars.textContent =
            '★'.repeat(record.rating) + '☆'.repeat(5 - record.rating);
        recordCard.appendChild(stars);

        const review = document.createElement('p');
        review.textContent = record.review || '작성한 후기가 없습니다.';
        recordCard.appendChild(review);

        if (record.again) {
            const again = document.createElement('p');
            again.textContent = '♥ 다시 만들고 싶은 디저트';
            recordCard.appendChild(again);
        }

        const deleteButton = document.createElement('button');
        deleteButton.className = 'delete-record';
        deleteButton.dataset.id = record.id;
        deleteButton.textContent = '기록 삭제';
        recordCard.appendChild(deleteButton);

        recordList.appendChild(recordCard);
    });
}

// 새로운 기록 저장하기
recordForm.addEventListener('submit', async function(event) {
    event.preventDefault();

    const newRecord = {
        id: Date.now(),
        name: document.getElementById('record-name').value.trim(),
        date: document.getElementById('record-date').value,
        rating: Number(document.getElementById('record-rating').value),
        review: document.getElementById('record-review').value.trim(),
        again: document.getElementById('record-again').checked,
        photo: null
    };

    if (!newRecord.name || !newRecord.date) {
        alert('디저트 이름과 만든 날짜를 입력해 주세요.');
        return;
    }

    const file = recordPhoto.files[0];

    if (file) {
        try {
            newRecord.photo = await compressImage(file);
        } catch (error) {
            alert('사진을 저장할 수 없습니다. 다른 사진을 선택해 주세요.');
            return;
        }
    }

    const updatedRecords = [newRecord, ...bakingRecords];

    try {
        localStorage.setItem(
            'bakingRecords',
            JSON.stringify(updatedRecords)
        );
    } catch (error) {
        alert('저장 공간이 부족합니다. 사진 용량을 줄여 다시 시도해 주세요.');
        return;
    }

    bakingRecords = updatedRecords;

    displayRecords();
    updateStats();
    recordForm.reset();
    photoPreview.innerHTML = '';

    alert('베이킹 기록이 저장되었습니다!');
});

// 기록 삭제하기
recordList.addEventListener('click', function(event) {
    if (event.target.classList.contains('delete-record')) {
        const recordId = Number(event.target.dataset.id);

        const updatedRecords = bakingRecords.filter(
            (record) => record.id !== recordId
        );

        localStorage.setItem(
            'bakingRecords',
            JSON.stringify(updatedRecords)
        );

        bakingRecords = updatedRecords;

        displayRecords();
        updateStats();
    }
});

// 베이킹 기록 통계 업데이트
function updateStats() {
    const totalRecords = bakingRecords.length;

    const againRecords = bakingRecords.filter(
        (record) => record.again
    ).length;

    document.getElementById('total-records').textContent = totalRecords;
    document.getElementById('again-records').textContent = againRecords;
}

// 페이지를 열 때 기록과 통계 표시
displayRecords();
updateStats();



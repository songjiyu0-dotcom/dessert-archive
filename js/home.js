
// 서버에서 디저트 데이터 가져오기
fetch('/api/desserts')
    .then(response => response.json())
    .then(desserts => {
        const featuredList = document.getElementById('featured-desserts');

        // 팝업에 필요한 요소 가져오기
        const modal = document.getElementById('home-dessert-modal');
        const modalDetail = document.getElementById('home-modal-detail');
        const closeModal = document.getElementById('home-close-modal');

        // 추천할 디저트 2개 선택
        const featuredDesserts = desserts.slice(0, 2);

        // 추천 디저트를 화면에 표시
        featuredDesserts.forEach(dessert => {
            const card = document.createElement('div');

            card.className = 'featured-card';

            card.innerHTML = `
                <img src="${dessert.image}" alt="${dessert.name}">
                <h3>${dessert.name}</h3>
                <p>${dessert.description}</p>
            `;

            // 카드를 클릭하면 상세 정보 표시
            card.addEventListener('click', () => {
                modalDetail.innerHTML = `
                    <img src="${dessert.image}" alt="${dessert.name}">
                    <h2>${dessert.name}</h2>
                    <p>분류: ${dessert.category}</p>
                    <p>${dessert.description}</p>
                    <h3>필요한 재료</h3>
                    <p>${dessert.ingredients.join(', ')}</p>
                `;

                modal.style.display = 'flex';
            });

            featuredList.appendChild(card);
        });

        // X 버튼을 누르면 팝업 닫기
        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        // 팝업 바깥 영역을 누르면 닫기
        modal.addEventListener('click', (event) => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    })
    .catch(error => {
        console.error('추천 디저트를 불러오지 못했습니다.', error);
    });

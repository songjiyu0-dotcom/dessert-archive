
// 서버에서 디저트 데이터 가져오기
fetch('/api/desserts')
    .then(response => response.json())
    .then(desserts => {
        const dessertList = document.getElementById('dessert-list');
        const modal = document.getElementById('dessert-modal');
        const modalDetail = document.getElementById('modal-detail');
        const closeModal = document.getElementById('close-modal');
        const filterButtons = document.querySelectorAll('.filter-btn');

        // 디저트 카드를 화면에 표시하는 함수
        function showDesserts(category) {
            dessertList.innerHTML = '';

            const filteredDesserts = category === 'all'
                ? desserts
                : desserts.filter(dessert => dessert.category === category);

            filteredDesserts.forEach(dessert => {
                const card = document.createElement('div');

                card.className = 'dessert-card';

                card.innerHTML = `
                    <img src="${dessert.image}" alt="${dessert.name}">
                    <h3>${dessert.name}</h3>
                    <p>${dessert.category}</p>
                    <p>${dessert.description}</p>
                    <p>재료: ${dessert.ingredients.join(', ')}</p>
                `;

                // 카드를 클릭하면 상세 레시피 표시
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

                dessertList.appendChild(card);
            });
        }

        // 처음에는 모든 디저트 표시
        showDesserts('all');

        // 카테고리 버튼 클릭 기능
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const category = button.dataset.category;

                showDesserts(category);

                filterButtons.forEach(btn => {
                    btn.classList.remove('active');
                });

                button.classList.add('active');
            });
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
        console.error('디저트 데이터를 불러오지 못했습니다.', error);
    });

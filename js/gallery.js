
// 서버에서 디저트 데이터 가져오기
fetch('/api/desserts')
    .then(response => response.json())
    .then(desserts => {
        const dessertList = document.getElementById('dessert-list');
        const modal = document.getElementById('dessert-modal');
        const modalDetail = document.getElementById('modal-detail');
        const closeModal = document.getElementById('close-modal');
        const filterButtons = document.querySelectorAll('.filter-btn');

        // 검색창과 검색 버튼
        const searchInput = document.getElementById('dessert-search');
        const searchButton = document.getElementById('search-btn');

        // 즐겨찾기 버튼
        const favoriteFilter = document.getElementById('favorite-filter');

        // 현재 선택된 필터
        let currentCategory = 'all';
        let currentKeyword = '';
        let showFavoritesOnly = false;

        // 저장된 즐겨찾기 불러오기
        let favorites = JSON.parse(
            localStorage.getItem('dessertFavorites') || '[]'
        ).map(Number);

        // 즐겨찾기 저장하기
        function saveFavorites() {
            localStorage.setItem(
                'dessertFavorites',
                JSON.stringify(favorites)
            );
        }

        // 디저트 목록 표시하기
        function showDesserts() {
            dessertList.innerHTML = '';

            let filteredDesserts = desserts.filter(dessert => {
                const matchesCategory =
                    currentCategory === 'all' ||
                    dessert.category === currentCategory;

                const matchesKeyword =
                    dessert.name.toLowerCase().includes(
                        currentKeyword.toLowerCase()
                    );

                const matchesFavorite =
                    !showFavoritesOnly ||
                    favorites.includes(Number(dessert.id));

                return matchesCategory &&
                    matchesKeyword &&
                    matchesFavorite;
            });

            // 검색 결과가 없을 때
            if (filteredDesserts.length === 0) {
                dessertList.innerHTML = `
                    <p class="no-result">
                        표시할 디저트가 없습니다.
                    </p>
                `;
                return;
            }

            filteredDesserts.forEach(dessert => {
                const card = document.createElement('div');
                card.className = 'dessert-card';

                const isFavorite = favorites.includes(Number(dessert.id));

                card.innerHTML = `
                    <button class="favorite-btn" type="button">
                        ${isFavorite ? '♥' : '♡'}
                    </button>
                    <img src="${dessert.image}" alt="${dessert.name}">
                    <h3>${dessert.name}</h3>
                    <p>${dessert.category}</p>
                    <p>${dessert.description}</p>
                    <p>재료: ${dessert.ingredients.join(', ')}</p>
                `;

                // 하트 버튼 기능
                const favoriteButton =
                    card.querySelector('.favorite-btn');

                favoriteButton.addEventListener('click', event => {
                    event.stopPropagation();

                    const dessertId = Number(dessert.id);

                    if (favorites.includes(dessertId)) {
                        favorites = favorites.filter(
                            id => id !== dessertId
                        );
                    } else {
                        favorites.push(dessertId);
                    }

                    saveFavorites();
                    showDesserts();
                });

                // 상세 레시피 팝업
                card.addEventListener('click', () => {
                    modalDetail.innerHTML = `
                        <img src="${dessert.image}" alt="${dessert.name}">
                        <h2>${dessert.name}</h2>
                        <p class="recipe-description">
                            ${dessert.description}
                        </p>

                        <div class="recipe-info">
                            <div>
                                <strong>조리 시간</strong>
                                <p>${dessert.time}</p>
                            </div>
                            <div>
                                <strong>난이도</strong>
                                <p>${dessert.difficulty}</p>
                            </div>
                            <div>
                                <strong>기준 인분</strong>
                                <p>${dessert.servings}</p>
                            </div>
                        </div>

                        <h3>INGREDIENTS</h3>
                        <ul class="recipe-ingredients">
                            ${dessert.ingredients.map(item =>
                                `<li>${item}</li>`
                            ).join('')}
                        </ul>

                        <h3>HOW TO MAKE</h3>
                        <ol class="recipe-steps">
                            ${dessert.steps.map(step =>
                                `<li>${step}</li>`
                            ).join('')}
                        </ol>
                    `;

                    modal.style.display = 'flex';
                });

                dessertList.appendChild(card);
            });
        }

        // 처음에는 전체 디저트 표시
        showDesserts();

        // 카테고리 필터
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                currentCategory = button.dataset.category;
                showFavoritesOnly = false;

                favoriteFilter.classList.remove('active');

                filterButtons.forEach(btn => {
                    btn.classList.remove('active');
                });

                button.classList.add('active');
                showDesserts();
            });
        });

        // 검색 버튼
        searchButton.addEventListener('click', () => {
            currentKeyword = searchInput.value.trim();
            showDesserts();
        });

        // Enter 키로 검색
        searchInput.addEventListener('keydown', event => {
            if (event.key === 'Enter') {
                currentKeyword = searchInput.value.trim();
                showDesserts();
            }
        });

        // 즐겨찾기 목록 보기
        favoriteFilter.addEventListener('click', () => {
            showFavoritesOnly = !showFavoritesOnly;

            favoriteFilter.classList.toggle(
                'active',
                showFavoritesOnly
            );

            // 즐겨찾기 목록을 볼 때는 카테고리 제한 해제
            if (showFavoritesOnly) {
                currentCategory = 'all';

                filterButtons.forEach(btn => {
                    btn.classList.remove('active');
                });
            } else {
                document.querySelector(
                    '[data-category="all"]'
                ).classList.add('active');
            }

            showDesserts();
        });

        // 팝업 닫기
        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        // 팝업 바깥을 누르면 닫기
        modal.addEventListener('click', event => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    })
    .catch(error => {
        console.error(
            '디저트 데이터를 불러오지 못했습니다.',
            error
        );
    });

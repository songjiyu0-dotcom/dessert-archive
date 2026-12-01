// 서버에서 디저트 데이터 가져오기
fetch('/api/desserts')
    .then(response => response.json())
    .then(desserts => {
        const dessertList = document.getElementById('dessert-list');

        // 디저트 데이터를 하나씩 화면에 표시
        desserts.forEach(dessert => {
            const card = document.createElement('div');

            card.className = 'dessert-card';

            card.innerHTML = `
                <img src="${dessert.image}" alt="${dessert.name}">
                <h3>${dessert.name}</h3>
                <p>${dessert.category}</p>
                <p>${dessert.description}</p>
                <p>재료: ${dessert.ingredients.join(', ')}</p>
            `;

            dessertList.appendChild(card);
        });
    })
    .catch(error => {
        console.error('디저트 데이터를 불러오지 못했습니다.', error);
    });

const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

// 디저트 데이터 제공 API
app.get('/api/desserts', (req, res) => {
    res.sendFile(__dirname + '/data/desserts.json');
});

// 웹사이트 파일들을 브라우저에 제공
app.use(express.static(__dirname));

// 서버 실행
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
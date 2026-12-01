# 🍰 Dessert Archive

**A little archive of sweet moments.**

디저트 레시피를 탐색하고, 베이킹 도구를 활용하며, 직접 만든 디저트와 소중한 순간을 기록하는 웹사이트입니다.

## Project Overview

Dessert Archive는 디저트와 베이킹에 관심 있는 사용자를 위한 웹 콘텐츠입니다.

다양한 디저트 레시피를 확인하고 베이킹에 필요한 도구를 이용할 수 있으며, MY ARCHIVE 페이지에서 자신만의 베이킹 기록을 저장하고 관리할 수 있습니다.

## Main Features

### 1. HOME
- 웹사이트 소개 및 메인 화면
- 추천 디저트 확인
- 디저트 상세 정보 팝업

### 2. RECIPE
- 다양한 디저트 레시피 제공
- 레시피 검색 기능
- 카테고리별 필터링
- 즐겨찾기 기능
- 레시피 상세 정보 확인

### 3. BAKING TOOLS
- Baking Timer: 베이킹 시간 측정
- Unit Converter: 재료 단위 변환
- Baking Checklist: 베이킹 준비 항목 체크

### 4. MY ARCHIVE
- 나만의 베이킹 기록 작성
- 디저트 사진 첨부 및 미리보기
- 별점 및 후기 작성
- 다시 만들고 싶은 디저트 표시
- 기록 조회 및 삭제
- 기록 통계 확인

### 5. ABOUT
- 프로젝트 소개
- 제작 목적 및 주요 기능 안내

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js, Express
- **Data:** JSON, LocalStorage
- **Deployment:** Render
- **Version Control:** GitHub

## Project Structure

```text
dessert-archive/
│
├── index.html
├── gallery.html
├── tools.html
├── records.html
├── about.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── home.js
│   ├── gallery.js
│   ├── timer.js
│   ├── converter.js
│   ├── checklist.js
│   └── records.js
│
├── data/
│   └── desserts.json
│
├── server.js
├── package.json
└── README.md
```

## Data Management

- **desserts.json:** 디저트 레시피 기본 데이터 저장
- **Express API:** 서버에서 레시피 데이터를 전달
- **LocalStorage:** 사용자가 작성한 베이킹 기록을 브라우저에 저장

## Website

- **Live Website:** https://dessert-archive.onrender.com
- **GitHub Repository:** https://github.com/songjiyu0-dotcom/dessert-archive

##  Project Goal

디저트와 베이킹이라는 주제를 바탕으로 사용자가 레시피를 탐색하고, 베이킹 과정을 편리하게 관리하며, 자신만의 기록을 쌓아갈 수 있는 아카이브를 만드는 것을 목표로 합니다.
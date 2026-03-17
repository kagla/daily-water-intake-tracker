# 💧 Daily Water Intake Tracker

하루 물 섭취량을 기록하고 목표 달성을 추적하는 풀스택 웹 애플리케이션입니다.

## 기술 스택

| 구분 | 기술 |
|------|------|
| Frontend | React 19, Vite 8, Tailwind CSS 4, Axios |
| Backend | Laravel 12, PHP, SQLite |

## 주요 기능

- 물 섭취량 빠른 추가 (250ml / 500ml / 750ml)
- 오늘의 섭취 기록 목록 조회 (최신순)
- 기록 삭제 (확인 다이얼로그)
- 진행률 바로 목표 대비 현황 시각화
- 목표(2000ml) 달성 시 축하 메시지 및 색상 변경

## 사전 요구사항

- PHP 8.2+
- Composer
- Node.js 18+
- npm

## 설치 및 실행

### 1. 저장소 클론

```bash
git clone <repository-url>
cd daily-water-intake-tracker
```

### 2. Backend (Laravel API)

```bash
cd api
composer install
cp .env.example .env
php artisan key:generate
touch database/database.sqlite
php artisan migrate
php artisan serve --port=8000
```

API 서버: http://localhost:8000

### 3. Frontend (React)

새 터미널을 열고:

```bash
cd frontend
npm install
npm run dev
```

브라우저에서 http://localhost:5173 접속

## 사용법

1. 브라우저에서 http://localhost:5173 접속
2. **빠른 추가** 버튼(250ml / 500ml / 750ml)을 클릭하여 물 섭취량 기록
3. 상단 진행률 바에서 목표 대비 현황 확인
4. 각 기록의 🗑️ 버튼으로 잘못된 기록 삭제
5. 2000ml 목표 달성 시 축하 배너 확인

## API 엔드포인트

| Method | Endpoint | 설명 | Body |
|--------|----------|------|------|
| GET | `/api/water-intakes/today` | 오늘의 기록 조회 | - |
| POST | `/api/water-intakes` | 새 기록 추가 | `{ "amount": 250 }` |
| DELETE | `/api/water-intakes/{id}` | 기록 삭제 | - |

## 프로젝트 구조

```
daily-water-intake-tracker/
├── api/                        # Laravel Backend
│   ├── app/
│   │   ├── Http/Controllers/
│   │   │   └── WaterIntakeController.php
│   │   └── Models/
│   │       └── WaterIntake.php
│   ├── database/
│   │   └── migrations/
│   │       └── create_water_intakes_table.php
│   └── routes/
│       └── api.php
├── frontend/                   # React Frontend
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   └── vite.config.js
└── README.md
```

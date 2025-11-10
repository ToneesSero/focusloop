# Focusloop / GoalTracker

GoalTracker — full-stack приложение для постановки целей и отслеживания прогресса. Пользователи создают цели с гибкими цветами, фиксируют историю обновлений, анализируют статистику (авторизация через tg в разработке). Проект состоит из FastAPI-бэкенда, React/Vite-фронтенда и Docker.

## Стек

**Backend**
- FastAPI + Uvicorn (`backend/app/main.py`)
- SQLAlchemy 2.0 + Alembic (PostgreSQL 15)
- JWT-аутентификация: passlib/bcrypt

**Frontend**
- React 19 + React Router 7 (`frontend/src`)
- Vite 7 + @vitejs/plugin-react
- Axios с interceptor'ами (`src/utils/api.js`)
- Framer Motion, lucide-react для анимаций/иконок

**Инфраструктура**
- Docker / Docker Compose (dev и prod конфиги)
- Nginx (frontend Dockerfile.prod)
- Общие `.env`-файлы

## Структура

```
goal-tracker/
├── backend/
│   ├── app/
│   │   ├── api/         # роутеры auth/goals/stats
│   │   ├── core/        # безопасность, JWT, Telegram utils
│   │   ├── models/      # SQLAlchemy-модели
│   │   ├── schemas/     # Pydantic-схемы
│   │   └── main.py
│   ├── alembic/         # миграции БД
│   └── requirements.txt
├── frontend/
│   ├── src/             # React-компоненты, страницы, стили
│   ├── vite.config.js   # dev-server + proxy /api → backend
│   └── package.json
├── docker-compose.yml           # dev
├── docker-compose.prod.yml      # прод
├── .env / .env.example / ...    # переменные окружения
└── README.md
```

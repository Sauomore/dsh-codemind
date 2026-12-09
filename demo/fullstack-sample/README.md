# Orbit（codemind 的验收样例）

一个刻意写得像“vibe coding 产物”的全栈小项目，用来验证 codemind 能不能把一个陌生仓库讲清楚。

- `frontend/`：React 18 + TypeScript + React Router + zustand + React Query + axios
- `backend/`：FastAPI + SQLAlchemy 2 + Pydantic

没有任何构建产物、没有 node_modules，全部是源码，所以扫描结果只反映代码本身。

前端入口：`src/main.tsx` → `src/App.tsx`（路由表）→ `pages/*` → `components/*` → `api/*` + `store/*`
后端入口：`backend/main.py`（`create_app`）→ `app/routes/*` → `app/services/*` → `app/db/*`

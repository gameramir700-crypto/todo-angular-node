# Application Full-Stack : Angular + Node.js + PostgreSQL (Docker & Ubuntu)

Application simple de gestion de tâches (**CRUD**) composée de :
- **Frontend** : Angular + Nginx (`frontend/`)
- **Backend** : Node.js + Express (`backend/`)
- **Base de données** : PostgreSQL (`pg`)

---

## Démarrage rapide avec Docker (recommandé)

```bash
docker compose up -d --build
```

- **Frontend** : http://localhost:4200
- **Backend API** : http://localhost:3000
- **PostgreSQL** : `localhost:5432` (`todo_db` / `todo_user` / `todo_password`)

Pour arrêter les conteneurs :
```bash
docker compose down
```

---

## Démarrage manuel sur Ubuntu (sans Docker pour Node/Angular)

### 1. Installer Node.js et PostgreSQL
```bash
sudo apt update && sudo apt install -y curl postgresql postgresql-contrib
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
sudo systemctl start postgresql
sudo -u postgres psql -c "CREATE USER todo_user WITH PASSWORD 'todo_password';"
sudo -u postgres psql -c "CREATE DATABASE todo_db OWNER todo_user;"
```

### 2. Backend
```bash
cd backend
npm install
npm start
```

### 3. Frontend
```bash
cd frontend
npm install --legacy-peer-deps
npx ng serve --host 0.0.0.0 --port 4200
```

---

## Publier sur GitHub

```bash
git init
git add .
git commit -m "Initial commit: Angular + Node.js + PostgreSQL + Docker"
git branch -M main
git remote add origin https://github.com/<votre-utilisateur>/<votre-repo>.git
git push -u origin main
```

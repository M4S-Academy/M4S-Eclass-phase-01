# #!/bin/bash

# set -e

# echo "Creating project structure..."

# # =========================
# # Root folders
# # =========================

# mkdir -p frontend
# mkdir -p backend
# mkdir -p database/init
# mkdir -p database/migrations
# mkdir -p database/seeds
# mkdir -p docs
# mkdir -p scripts

# # =========================
# # Frontend - Next.js
# # =========================

# echo "Creating Next.js frontend..."

# npx create-next-app@latest frontend \
#   --typescript \
#   --tailwind \
#   --eslint \
#   --app \
#   --src-dir \
#   --import-alias "@/*"

# # =========================
# # Backend - Spring Boot
# # =========================

# echo "Creating Spring Boot backend..."

# curl "https://start.spring.io/starter.zip" \
#   -d type=maven-project \
#   -d language=java \
#   -d bootVersion=3.5.0 \
#   -d baseDir=backend \
#   -d groupId=com.m4s \
#   -d artifactId=academy \
#   -d name=academy \
#   -d packageName=com.m4s.academy \
#   -d packaging=jar \
#   -d javaVersion=21 \
#   -d dependencies=web,data-jpa,security,validation,postgresql,lombok \
#   -o backend.zip


# unzip backend.zip
# rm backend.zip

# # =========================
# # Backend package folders
# # =========================

# mkdir -p backend/src/main/java/com/m4s/academy/config
# mkdir -p backend/src/main/java/com/m4s/academy/security
# mkdir -p backend/src/main/java/com/m4s/academy/auth
# mkdir -p backend/src/main/java/com/m4s/academy/user
# mkdir -p backend/src/main/java/com/m4s/academy/student
# mkdir -p backend/src/main/java/com/m4s/academy/teacher
# mkdir -p backend/src/main/java/com/m4s/academy/subject
# mkdir -p backend/src/main/java/com/m4s/academy/classroom
# mkdir -p backend/src/main/java/com/m4s/academy/enrollment
# mkdir -p backend/src/main/java/com/m4s/academy/attendance
# mkdir -p backend/src/main/java/com/m4s/academy/payment
# mkdir -p backend/src/main/java/com/m4s/academy/schedule
# mkdir -p backend/src/main/java/com/m4s/academy/file
# mkdir -p backend/src/main/java/com/m4s/academy/common

# mkdir -p backend/src/main/resources/db/migration

# =========================
# Backend application config
# =========================

cat > backend/src/main/resources/application.yml << 'EOF'
spring:
  application:
    name: academy

  datasource:
    url: jdbc:postgresql://localhost:5432/m4s_academy
    username: m4s_user
    password: m4s_password

  jpa:
    hibernate:
      ddl-auto: update
    show-sql: true
    properties:
      hibernate:
        format_sql: true

server:
  port: 8080

app:
  jwt:
    secret: change-this-secret-key-in-production
    access-token-expiration-ms: 900000
    refresh-token-expiration-ms: 604800000
EOF

# =========================
# Database files
# =========================

cat > database/init/01-create-database.sql << 'EOF'
CREATE DATABASE m4s_academy;
EOF

cat > database/migrations/001_initial_schema.sql << 'EOF'
-- Initial database schema placeholder
-- Later you can add students, teachers, classes, payments, attendance tables here.
EOF

cat > database/seeds/001_seed_roles.sql << 'EOF'
-- Seed data placeholder
-- Example roles: ADMIN, TEACHER, STUDENT
EOF

# =========================
# Docker Compose
# =========================

cat > docker-compose.yml << 'EOF'
services:
  postgres:
    image: postgres:16
    container_name: m4s_postgres
    restart: always
    environment:
      POSTGRES_DB: m4s_academy
      POSTGRES_USER: m4s_user
      POSTGRES_PASSWORD: m4s_password
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7
    container_name: m4s_redis
    restart: always
    ports:
      - "6379:6379"

volumes:
  postgres_data:
EOF

# =========================
# Root .gitignore
# =========================

cat > .gitignore << 'EOF'
# Node
node_modules/
.next/
out/
dist/
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Java / Spring Boot
target/
*.class
*.jar
*.war
*.ear

# IDE
.idea/
.vscode/
*.iml

# OS
.DS_Store
Thumbs.db

# Logs
*.log

# Docker
docker-data/

# Secrets
application-prod.yml
*.pem
*.key
EOF

# =========================
# Frontend env example
# =========================

cat > frontend/.env.example << 'EOF'
NEXT_PUBLIC_API_URL=http://localhost:8080/api
EOF

# =========================
# Backend env example
# =========================

cat > backend/.env.example << 'EOF'
DATABASE_URL=jdbc:postgresql://localhost:5432/m4s_academy
DATABASE_USERNAME=m4s_user
DATABASE_PASSWORD=m4s_password
JWT_SECRET=change-this-secret-key
EOF

# =========================
# README
# =========================

cat > README.md << 'EOF'
# M4S Academy Platform

## Tech Stack

### Frontend
- Next.js
- TypeScript
- Tailwind CSS

### Backend
- Spring Boot
- Java
- Spring Security
- JWT
- Spring Data JPA / Hibernate

### Database
- PostgreSQL

### Cache
- Redis

### Deployment
- Docker
- Cloud Run / AWS / Railway / Render

---

## Project Structure

```txt
frontend/   Next.js frontend app
backend/    Spring Boot backend API
database/   SQL migrations, seed files, and database setup
docs/       Documentation
scripts/    Helper scripts
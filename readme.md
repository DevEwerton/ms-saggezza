# ms-saggezza

Minimal MVP with **two microservices** following a **Clean Architecture** layout:

- **auth_service** — user registration & login, issues **JWT** (payload includes `sub` = user id and `role`).  
- **supply_service** — manages **suppliers**, **products**, and **deliveries**. **All routes require JWT**.  

---

## Requirements
- Node.js 18+  
- Docker (to run MySQL + phpMyAdmin) or a local MySQL instance  

---

## Start the database (Docker)
```bash
docker compose up -d
# ms-saggezza

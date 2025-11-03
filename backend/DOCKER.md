# Docker Setup Guide

## Option 1: Run PostgreSQL Only (Recommended for Local Development)

If you want to run PostgreSQL in Docker but run the API locally:

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Start PostgreSQL only:
   ```bash
   docker-compose -f docker-compose.postgres.yml up -d
   ```

   Or to see logs:
   ```bash
   docker-compose -f docker-compose.postgres.yml up
   ```

3. Update your `.env` file:
   ```env
   PORT=3000
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   DATABASE_URL=postgresql://user:password@localhost:5432/generations_db
   NODE_ENV=development
   ```

4. Run your API locally:
   ```bash
   npm run dev
   ```

### Stop PostgreSQL
```bash
docker-compose -f docker-compose.postgres.yml down
```

### Stop and Remove Volume (deletes data)
```bash
docker-compose -f docker-compose.postgres.yml down -v
```

---

## Option 2: Run Both PostgreSQL and API with Docker Compose

To run everything in Docker:

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Start all services:
   ```bash
   docker-compose up
   ```

   Or run in detached mode (background):
   ```bash
   docker-compose up -d
   ```

3. The API will be available at `http://localhost:3000`

### Stop all services:
```bash
docker-compose down
```

### Stop and remove volumes (deletes database data):
```bash
docker-compose down -v
```

---

## PostgreSQL Connection Details

When running PostgreSQL in Docker:
- **Host**: `localhost` (from your machine) or `postgres` (from Docker network)
- **Port**: `5432`
- **Database**: `generations_db`
- **Username**: `user`
- **Password**: `password`

### Connection String
```
postgresql://user:password@localhost:5432/generations_db
```

---

## Useful Docker Commands

### View running containers
```bash
docker ps
```

### View logs
```bash
# PostgreSQL logs
docker logs generations_postgres

# API logs
docker logs generations_api
```

### Follow logs (real-time)
```bash
docker-compose -f docker-compose.postgres.yml logs -f postgres
```

### Check if PostgreSQL is healthy
```bash
docker exec generations_postgres pg_isready -U user
```

### Connect to PostgreSQL from command line
```bash
docker exec -it generations_postgres psql -U user -d generations_db
```

### List Docker volumes
```bash
docker volume ls
```

### Remove all unused volumes
```bash
docker volume prune
```

---

## Troubleshooting

### Port 5432 already in use
If you get an error that port 5432 is already in use:

1. Check what's using it:
   ```bash
   # Windows
   netstat -ano | findstr :5432
   
   # Mac/Linux
   lsof -i :5432
   ```

2. Either:
   - Stop the service using port 5432
   - Or change the port in docker-compose file:
     ```yaml
     ports:
       - "5433:5432"  # Use 5433 on host instead
     ```

### Container keeps restarting
Check logs to see the error:
```bash
docker logs generations_postgres
```

### Database not connecting
1. Make sure PostgreSQL container is running:
   ```bash
   docker ps
   ```

2. Check health status:
   ```bash
   docker exec generations_postgres pg_isready -U user
   ```

3. Verify connection string in your `.env` matches Docker settings

### Reset database
To completely reset the database:
```bash
docker-compose -f docker-compose.postgres.yml down -v
docker-compose -f docker-compose.postgres.yml up -d
```

This will delete all data and recreate the database.




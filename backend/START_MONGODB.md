# How to Start MongoDB

## Option 1: Start MongoDB Using Docker (Recommended)

This is the easiest way if you have Docker Desktop installed.

```bash
cd backend
docker-compose -f docker-compose.mongodb.yml up -d
```

Then use this connection string in your `.env`:
```
DATABASE_URL=mongodb://user:password@localhost:27017/generations_db?authSource=admin
```

## Option 2: Start MongoDB Service (Windows)

If you have MongoDB installed as a Windows service:

1. **Open Services:**
   - Press `Win + R`
   - Type `services.msc` and press Enter

2. **Find MongoDB:**
   - Look for "MongoDB Server" or "MongoDB"
   - Right-click and select "Start"

3. **Verify it's running:**
   - Check the status shows "Running"

Then use this connection string:
```
DATABASE_URL=mongodb://localhost:27017/generations_db
```

## Option 3: Start MongoDB Manually (Command Line)

If MongoDB is installed but not as a service:

1. **Open Command Prompt or PowerShell as Administrator**

2. **Navigate to MongoDB bin directory:**
   ```bash
   cd "C:\Program Files\MongoDB\Server\<version>\bin"
   ```
   (Replace `<version>` with your MongoDB version, e.g., `7.0`)

3. **Start MongoDB:**
   ```bash
   mongod --dbpath "C:\data\db"
   ```
   (You may need to create the `C:\data\db` folder first)

4. **Keep this window open** - MongoDB will run in this terminal

Then use this connection string:
```
DATABASE_URL=mongodb://localhost:27017/generations_db
```

## Quick Check: Is MongoDB Running?

Open MongoDB Compass and try to connect to `mongodb://localhost:27017`. If it connects, MongoDB is running.

## Recommended Solution

**Use Docker** - It's the easiest and most reliable:

```bash
cd backend
docker-compose -f docker-compose.mongodb.yml up -d
```

Then verify it's running:
```bash
docker ps
```

You should see `generations_mongodb` in the list.


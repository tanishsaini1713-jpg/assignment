# How to Run MongoDB Database - Step by Step Guide

This guide will help you run MongoDB database using Docker. Follow these steps one by one.

## Prerequisites

Before you start, make sure you have:
- ✅ Docker Desktop installed and running on your computer
- ✅ You can see the Docker icon in your system tray (Windows/Mac) or know Docker is running (Linux)

---

## Step-by-Step Instructions

### Step 1: Open Terminal/Command Prompt

- **Windows**: Press `Win + R`, type `powershell` or `cmd`, press Enter
- **Mac**: Press `Cmd + Space`, type `Terminal`, press Enter
- **Linux**: Press `Ctrl + Alt + T` or search for Terminal

### Step 2: Check Docker Desktop is Running ⚠️ IMPORTANT!

**Before proceeding, make sure Docker Desktop is running:**

1. **On Windows:**
   - Look for the Docker whale icon 🐳 in your system tray (bottom-right corner)
   - If you don't see it, open Docker Desktop from Start Menu
   - Wait for the icon to be steady (not animating) - this means Docker is ready

2. **How to check:**
   - Right-click the whale icon 🐳 in system tray
   - It should say "Docker Desktop is running"
   - If it says "Docker Desktop is stopped", click "Start Docker Desktop"

**If Docker Desktop is not installed:**
- Download from: https://www.docker.com/products/docker-desktop/
- Install it and restart your computer

### Step 3: Navigate to Backend Folder

Type this command and press Enter:

```bash
cd backend
```

**Note**: Make sure you are in the project folder. If you're in `kunal_assignment` folder, you should type:
```bash
cd backend
```

To check if you're in the right folder, type `dir` (Windows) or `ls` (Mac/Linux) and you should see `docker-compose.mongodb.yml` file.

### Step 4: Start MongoDB Database

Type this command and press Enter:

```bash
docker-compose -f docker-compose.mongodb.yml up -d
```

Or to see logs:
```bash
docker-compose -f docker-compose.mongodb.yml up
```

**What this does:**
- Downloads MongoDB 7 image (if not already downloaded)
- Creates a container named `generations_mongodb`
- Starts the database in the background
- Makes it available on port 27017

**Expected output:**
```
Creating network "backend_default" if needed
Creating generations_mongodb ... done
```

### Step 5: Verify MongoDB is Running

Type this command and press Enter:

```bash
docker ps
```

**You should see:**
```
CONTAINER ID   IMAGE       STATUS          PORTS                    NAMES
xxxxxxxxx      mongo:7     Up X seconds    0.0.0.0:27017->27017/tcp generations_mongodb
```

If you see this, **MongoDB is running successfully!** ✅

---

## Connection Details

Your MongoDB database is now running with these settings:

- **Host (for your code)**: `localhost`
- **Port**: `27017`
- **Database Name**: `generations_db`
- **Username**: `user`
- **Password**: `password`

### Update Your .env File

Create or update your `.env` file in the `backend` folder with:

```env
PORT=3000
JWT_SECRET=your-super-secret-jwt-key-change-in-production
DATABASE_URL=mongodb://user:password@localhost:27017/generations_db?authSource=admin
NODE_ENV=development
```

---

## Common Commands You Might Need

### Check Database Logs (if something goes wrong)
```bash
docker logs generations_mongodb
```

### Stop the Database
```bash
docker-compose -f docker-compose.mongodb.yml down
```

### Start the Database Again (if you stopped it)
```bash
docker-compose -f docker-compose.mongodb.yml up -d
```

### Restart the Database
```bash
docker-compose -f docker-compose.mongodb.yml restart
```

### Delete Database and All Data (Fresh Start)
```bash
docker-compose -f docker-compose.mongodb.yml down -v
```
**Warning**: This will delete all your data!

Then start it again:
```bash
docker-compose -f docker-compose.mongodb.yml up -d
```

---

## Troubleshooting

### Problem: "docker-compose" command not found

**Solution**: You might need to use `docker compose` (with space) instead:
```bash
docker compose -f docker-compose.mongodb.yml up -d
```

### Problem: Port 27017 is already in use

**Error Message**: 
```
Error: bind: address already in use
```

**Solution**: 
1. Check if MongoDB is already running:
   ```bash
   docker ps
   ```

2. If you see another MongoDB container, stop it:
   ```bash
   docker stop <container-name>
   ```

3. Or change the port in `docker-compose.mongodb.yml`:
   - Change `"27017:27017"` to `"27018:27017"`
   - Then update your `.env` file to use port 27018

### Problem: Docker Desktop is not running

**Error Message**: 
```
unable to get image 'mongo:7': error during connect: Get "http://%2F%2F.%2Fpipe%2FdockerDesktopLinuxEngine/v1.51/images/mongo:7/json": open //./pipe/dockerDesktopLinuxEngine: The system cannot find the file specified.
```

**OR**

```
Cannot connect to Docker daemon
```

**Solution for Windows**:
1. **Check if Docker Desktop is installed:**
   - Look for "Docker Desktop" in your Start Menu
   - Or search for "Docker" in Windows search

2. **Start Docker Desktop:**
   - Click the Start button (Windows icon)
   - Type "Docker Desktop" and press Enter
   - Or find it in your installed programs

3. **Wait for Docker Desktop to start:**
   - You'll see the Docker Desktop window open
   - Look for a whale icon 🐳 in your system tray (bottom-right corner of your screen)
   - Wait until the icon stops animating (usually 30-60 seconds)
   - The whale icon should be steady (not animated) when ready

4. **Verify Docker is running:**
   - Right-click the whale icon in system tray
   - Make sure it shows "Docker Desktop is running"

5. **Try the command again:**
   ```bash
   docker-compose -f docker-compose.mongodb.yml up -d
   ```

**If Docker Desktop is not installed:**
1. Download Docker Desktop from: https://www.docker.com/products/docker-desktop/
2. Install it following the installer instructions
3. Restart your computer after installation
4. Start Docker Desktop and wait for it to fully start

### Problem: Database not connecting from your application

**Check these:**
1. Is the container running? Type: `docker ps`
2. Is the `DATABASE_URL` in `.env` correct?
   - Should be: `mongodb://user:password@localhost:27017/generations_db?authSource=admin`
3. Are you using `localhost` (not `127.0.0.1`) in connection string?

### Connect to MongoDB from command line
```bash
docker exec -it generations_mongodb mongosh -u user -p password --authenticationDatabase admin
```

---

## Visual Summary

```
┌─────────────────────────────────────────┐
│  1. Check Docker Desktop is Running 🐳  │
│     (Look for whale icon in system tray) │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│  2. Open Terminal                        │
│     cd backend                           │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│  3. Start MongoDB                        │
│     docker-compose -f                     │
│       docker-compose.mongodb.yml up -d  │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│  4. Verify it's running                 │
│     docker ps                            │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│  5. Update .env file with               │
│     DATABASE_URL=                       │
│     mongodb://user:password@            │
│     localhost:27017/generations_db?    │
│     authSource=admin                    │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│  6. Start your API                      │
│     npm run dev                          │
└─────────────────────────────────────────┘
```

---

## Next Steps

Once MongoDB is running:

1. ✅ Make sure your `.env` file has the correct `DATABASE_URL`
2. ✅ Start your Node.js application:
   ```bash
   npm run dev
   ```
3. ✅ Your application will automatically connect to MongoDB on first run

---

## Still Having Issues?

1. Check if Docker Desktop is running
2. Verify you're in the `backend` folder
3. Check the logs: `docker logs generations_mongodb`
4. Try restarting Docker Desktop
5. Make sure no other application is using port 27017

---

**That's it! Your MongoDB database is now running and ready to use.** 🎉


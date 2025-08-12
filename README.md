# Healthcheck Service

This project is part of **Go Agile Cloud Assignment 1**.  
It implements a simple Node.js web service with a `/health` endpoint that returns the health status of the service.  
The service is containerized using Docker and can be deployed to AWS EC2.

---

## 📌 Approach to Solving the Problem

1. **Requirement Understanding**  
   - Create a simple web service in Node.js.  
   - Add a `/health` endpoint returning status information.  
   - Containerize the application using Docker.  
   - Prepare it for deployment on AWS EC2.

2. **Implementation Steps**  
   - Created a basic Node.js Express server (`index.js`).  
   - Implemented a GET `/health` route that returns `{ status: "fine" }`.  
   - Added a `Dockerfile` to build the service into a container image.  
   - Verified the container locally using Docker.

---

## 🛠 Steps to Build, Deploy, and Test

### 1. Build Locally
```
# Clone this repository
git clone https://github.com/<USERNAME>/<REPO>.git
cd <REPO>

# Install dependencies
npm install

# Run locally
node index.js

Open in browser:

http://localhost:3000/health  

Expected response:
```json
{ "status": "fine" }
```

### 2. Build Docker Image
```
docker build -t healthcheck-service .
```
### 3. Run Docker Container Locally
```
docker run -p 3000:3000 healthcheck-service

```





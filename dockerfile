# Use lightweight Node.js image as base
FROM node:18-alpine

# Set working directory inside container
WORKDIR /usr/src/app

# Copy package files to install dependencies
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all app files
COPY . .

# Expose port 3000 to outside world
EXPOSE 3000

# Run the app
CMD ["node", "index.js"]

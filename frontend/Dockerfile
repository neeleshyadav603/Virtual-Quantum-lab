FROM node:18-alpine

WORKDIR /app
<<<<<<< HEAD
=======
ARG VITE_API_URL=http://localhost:8000
ENV VITE_API_URL=$VITE_API_URL
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758

# Copy package files
COPY frontend/package.json frontend/package-lock.json ./

# Install dependencies
RUN npm install

# Copy frontend code
COPY frontend/src ./src
COPY frontend/public ./public
COPY frontend/index.html frontend/vite.config.js frontend/tailwind.config.js frontend/postcss.config.js ./

# Build frontend
RUN npm run build

# Serve with a simple HTTP server
FROM node:18-alpine
RUN npm install -g serve
WORKDIR /app
COPY --from=0 /app/dist ./dist

EXPOSE 3000

CMD ["serve", "-s", "dist", "-l", "3000"]

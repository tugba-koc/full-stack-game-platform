FROM node:22-bookworm-slim
WORKDIR /app
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci
COPY frontend/ ./
EXPOSE 8082
CMD ["npx", "expo", "start", "--host", "lan", "--port", "8082"]

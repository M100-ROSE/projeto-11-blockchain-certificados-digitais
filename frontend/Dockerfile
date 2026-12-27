# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json* ./ 2>/dev/null || true
RUN npm ci --prefer-offline --no-audit
COPY . .
EXPOSE 3000
CMD ["npm", "run", "dev"]

# Production stage
FROM node:18-alpine AS runner
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci --prefer-offline --only-required
COPY . .
EXPOSE 3000
CMD ["npm", "start"]

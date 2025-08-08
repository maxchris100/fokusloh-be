# Build stage
FROM node:22-alpine AS builder

WORKDIR /usr/src/app

# Install build dependencies including OpenSSL
RUN apk add --no-cache python3 make g++ openssl openssl-dev

# Install pnpm
RUN npm install -g pnpm

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy source code
COPY . .

# Generate Prisma client and build
RUN npx prisma generate
RUN pnpm build

# Production stage
FROM node:22-alpine AS production

WORKDIR /usr/src/app

# Install only required production dependencies
RUN apk add --no-cache openssl

# Install pnpm
RUN npm install -g pnpm

# Copy package files and prisma schema
COPY package.json pnpm-lock.yaml ./
COPY prisma ./prisma/

# Install production dependencies only
RUN pnpm install --prod --frozen-lockfile

# Generate Prisma client in production environment
RUN npx prisma generate

# Copy necessary file from builder
COPY --from=builder /usr/src/app/dist/src ./dist

EXPOSE 3000

CMD ["pnpm", "start:prod"]
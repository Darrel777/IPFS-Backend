import dotenv from "dotenv";

dotenv.config();

export const env = {
  PORT: process.env.PORT || "3000",

  DB_HOST: process.env.DB_HOST || "localhost",
  DB_PORT: Number(process.env.DB_PORT || 5432),
  DB_USER: process.env.DB_USER || "postgres",
  DB_PASSWORD: process.env.DB_PASSWORD || "password",
  DB_NAME: process.env.DB_NAME || "ijazah_db",

  IPFS_API_URL: process.env.IPFS_API_URL || "http://127.0.0.1:5001",
  IPFS_GATEWAY_URL: process.env.IPFS_GATEWAY_URL || "http://127.0.0.1:8080",
};
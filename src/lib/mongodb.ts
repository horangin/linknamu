import "server-only";
import { MongoClient } from "mongodb";
import { attachDatabasePool } from "@vercel/functions";

// 개발 중 핫 리로드로 연결이 계속 늘어나지 않도록 전역에 재사용합니다.
const globalForMongo = globalThis as unknown as { mongoClient?: MongoClient };

function getClient() {
  if (globalForMongo.mongoClient) return globalForMongo.mongoClient;

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다.");
  }

  const client = new MongoClient(uri);
  // Vercel Fluid Compute에서 인스턴스가 정리될 때 유휴 연결을 닫아 줍니다.
  attachDatabasePool(client);
  globalForMongo.mongoClient = client;
  return client;
}

export type ClickDoc = { _id: string; count: number };

export function clicksCollection() {
  return getClient().db("linknamu").collection<ClickDoc>("clicks");
}

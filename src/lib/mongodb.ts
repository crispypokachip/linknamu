import { MongoClient } from "mongodb";

// 개발 중 핫 리로드나 서버리스 재사용 시 연결이 중복 생성되지 않도록 보관합니다.
const cache = globalThis as typeof globalThis & {
  mongoClient?: Promise<MongoClient>;
};

export async function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다.");

  cache.mongoClient ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
  })
    .connect()
    .catch((error) => {
      cache.mongoClient = undefined; // 다음 요청에서 다시 연결
      throw error;
    });

  return (await cache.mongoClient).db("linknamu");
}

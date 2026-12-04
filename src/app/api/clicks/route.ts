import { connection } from "next/server";
import { clicksCollection } from "@/lib/mongodb";
import { profile } from "@/data/profile";

/** 모든 링크의 클릭 수를 { [id]: count } 형태로 한 번에 돌려줍니다. */
export async function GET() {
  await connection(); // 빌드 때 미리 만들지 않고 요청마다 최신 값을 읽습니다.

  const ids = profile.links.map((link) => link.id);
  const docs = await clicksCollection()
    .find({ _id: { $in: ids } })
    .toArray();

  const counts: Record<string, number> = Object.fromEntries(ids.map((id) => [id, 0]));
  for (const doc of docs) counts[doc._id] = doc.count;

  return Response.json(counts, { headers: { "Cache-Control": "no-store" } });
}

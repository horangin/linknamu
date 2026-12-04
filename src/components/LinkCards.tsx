"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";

type Counts = Record<string, number>;

export default function LinkCards({ links }: { links: LinkItem[] }) {
  // 데이터를 받기 전에는 모두 0회로 보여 줍니다.
  const [counts, setCounts] = useState<Counts>(() =>
    Object.fromEntries(links.map((link) => [link.id, 0])),
  );

  // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져옵니다.
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/clicks", { signal: controller.signal, cache: "no-store" })
      .then((res) => (res.ok ? (res.json() as Promise<Counts>) : null))
      .then((data) => {
        if (!data) return;
        // 받아오는 사이에 누른 클릭이 사라지지 않도록 큰 값을 남깁니다.
        setCounts((prev) => {
          const next = { ...prev };
          for (const [id, count] of Object.entries(data)) {
            next[id] = Math.max(next[id] ?? 0, count);
          }
          return next;
        });
      })
      .catch(() => {
        // 불러오지 못하면 0회로 둡니다.
      });
    return () => controller.abort();
  }, []);

  function handleClick(id: string) {
    // 화면에는 바로 +1 하고, 서버 값이 오면 그 값으로 맞춥니다.
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    // keepalive: 새 탭으로 이동하거나 페이지를 떠나도 요청이 끝까지 전송됩니다.
    fetch(`/api/clicks/${encodeURIComponent(id)}`, { method: "POST", keepalive: true })
      .then((res) => (res.ok ? (res.json() as Promise<{ count: number }>) : null))
      .then((data) => {
        if (data) setCounts((prev) => ({ ...prev, [id]: Math.max(prev[id] ?? 0, data.count) }));
      })
      .catch(() => {});
  }

  return (
    <ul className="mt-10 flex w-full flex-col gap-8">
      {links.map((link) => {
        const external = !link.url.startsWith("mailto:");
        const count = counts[link.id] ?? 0;
        return (
          <li key={link.id}>
            <a
              href={link.url}
              onClick={() => handleClick(link.id)}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              className="relative flex h-16 items-center justify-center rounded-xl border-2 border-foreground bg-card px-16 font-medium transition hover:-translate-y-0.5 hover:border-accent hover:text-accent focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {link.title}
              <span
                className="absolute right-5 text-xs font-normal text-muted tabular-nums"
                aria-label={`클릭 ${count}회`}
              >
                {count.toLocaleString("ko-KR")}회
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

"use client";

import type { SiteLink } from "@/data/site";

export default function LinkCard({ link }: { link: SiteLink }) {
  // sendBeacon은 페이지를 벗어나도 전송되므로 링크 이동을 막지 않습니다.
  const recordClick = () => {
    navigator.sendBeacon(`/api/clicks/${link.id}`);
  };

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={recordClick}
      className="flex min-h-16 w-full items-center justify-center rounded-2xl border-2 border-current px-6 py-4 text-center font-medium transition-colors hover:border-emerald-700 hover:bg-emerald-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
    >
      {link.title}
    </a>
  );
}

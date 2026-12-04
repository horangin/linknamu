export type LinkItem = {
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** 비워두면 이름 첫 글자가 표시됩니다. */
  avatarUrl?: string;
  links: LinkItem[];
};

// 프로필과 링크는 여기만 고치면 됩니다.
export const profile: Profile = {
  name: "홍길동",
  bio: "세계 최강 바이브 코더",
  avatarUrl: "",
  links: [
    { title: "GitHub", url: "https://github.com" },
    { title: "블로그", url: "https://example.com/blog" },
    { title: "포트폴리오", url: "https://example.com/portfolio" },
    { title: "이메일 보내기", url: "mailto:hello@example.com" },
  ],
};

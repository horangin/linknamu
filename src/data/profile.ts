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

// TODO: 아래는 보여주기용 더미 값입니다. 실제 내용으로 바꿔 주세요.
// 사진은 public/ 폴더에 넣고 "/파일이름.jpg" 형태로 적으면 됩니다.
export const profile: Profile = {
  name: "김개발",
  bio: "풀스택 개발자 | 최근에 AI 모델 개발을 많이 했어요",
  avatarUrl: "https://placehold.co/224x224/orange/white",
  links: [
    { title: "GitHub", url: "https://github.com/username" },
    { title: "LinkedIn", url: "https://www.linkedin.com/in/username" },
    { title: "Blog", url: "https://example.com" },
  ],
};

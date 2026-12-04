export type LinkItem = {
  /** 클릭 수를 저장할 때 쓰는 고유 키입니다. 한 번 정하면 바꾸지 마세요. */
  id: string;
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
    { id: "github", title: "GitHub", url: "https://github.com/username" },
    { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/in/username" },
    { id: "blog", title: "Blog", url: "https://example.com" },
  ],
};

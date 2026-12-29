export type SiteLink = {
  /** 클릭 수 저장 키. 배포 후 바꾸면 집계가 새로 시작됩니다. */
  id: string;
  title: string;
  url: string;
};

// TODO: 아래 값은 모두 보여 주기용 더미입니다. 실제 내용으로 바꾸세요.
export const profile = {
  name: "박준형",
  bio: "최강의 변리사",
  // public/ 폴더에 사진을 넣고 "/profile.jpg"처럼 지정하세요.
  photo: "/profile-placeholder.svg",
};

export const links: SiteLink[] = [
  { id: "github", title: "GitHub", url: "https://example.com/github" },
  { id: "linkedin", title: "LinkedIn", url: "https://example.com/linkedin" },
  { id: "blog", title: "Blog", url: "https://example.com/blog" },
];

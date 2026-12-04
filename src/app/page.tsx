import { profile } from "@/data/profile";

export default function Home() {
  const { name, bio, avatarUrl, links } = profile;

  return (
    <main className="mx-auto flex w-full max-w-[420px] flex-1 flex-col items-center px-6 pt-12 pb-16">
      {/* 원형 프로필 사진 */}
      {avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={avatarUrl}
          alt={`${name} 프로필 사진`}
          className="size-56 rounded-full border-2 border-foreground object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={`${name} 프로필 사진`}
          className="flex size-56 items-center justify-center rounded-full border-2 border-foreground bg-card text-6xl font-bold text-accent"
        >
          {name.charAt(0)}
        </div>
      )}

      {/* 이름 */}
      <h1 className="mt-16 text-xl font-semibold">{name}</h1>

      {/* 한줄소개 */}
      <p className="mt-4 text-center text-lg text-muted">{bio}</p>

      {/* 링크카드 목록 */}
      <ul className="mt-10 flex w-full flex-col gap-8">
        {links.map((link) => {
          const external = !link.url.startsWith("mailto:");
          return (
            <li key={link.url}>
              <a
                href={link.url}
                {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                className="flex h-16 items-center justify-center rounded-xl border-2 border-foreground bg-card px-5 font-medium transition hover:-translate-y-0.5 hover:border-accent hover:text-accent focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {link.title}
              </a>
            </li>
          );
        })}
      </ul>
    </main>
  );
}

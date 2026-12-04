import { profile } from "@/data/profile";

export default function Home() {
  const { name, bio, avatarUrl, links } = profile;

  return (
    <main className="mx-auto flex w-full max-w-[480px] flex-1 flex-col items-center px-5 pt-14 pb-10">
      {avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={avatarUrl}
          alt={`${name} 프로필 사진`}
          className="size-28 rounded-full border-4 border-card object-cover shadow-md"
        />
      ) : (
        <div
          role="img"
          aria-label={`${name} 프로필 사진`}
          className="flex size-28 items-center justify-center rounded-full border-4 border-card bg-accent text-5xl font-bold text-white shadow-md"
        >
          {name.charAt(0)}
        </div>
      )}

      <h1 className="mt-5 text-2xl font-bold">{name}</h1>
      <p className="mt-2 text-center text-[15px] text-muted">{bio}</p>

      <ul className="mt-8 flex w-full flex-col gap-3">
        {links.map((link) => {
          const external = !link.url.startsWith("mailto:");
          return (
            <li key={link.url}>
              <a
                href={link.url}
                {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                className="block rounded-2xl border border-line bg-card px-5 py-[18px] text-center font-semibold transition hover:-translate-y-0.5 hover:border-accent hover:shadow-lg focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {link.title}
              </a>
            </li>
          );
        })}
      </ul>

      <footer className="mt-12 text-[13px] text-muted">🌳 링크나무</footer>
    </main>
  );
}

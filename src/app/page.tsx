import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import { links } from "@/data/site";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-lg px-4 py-10 sm:py-16">
      <Profile />
      <ul className="mt-12 flex flex-col gap-8">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} />
          </li>
        ))}
      </ul>
    </main>
  );
}

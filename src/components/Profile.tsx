import Image from "next/image";
import { profile } from "@/data/site";

export default function Profile() {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={profile.photo}
        alt={`${profile.name} 프로필 사진`}
        width={192}
        height={192}
        loading="eager"
        className="size-40 rounded-full border-2 border-foreground object-cover sm:size-48"
      />
      <h1 className="mt-10 text-2xl font-bold">{profile.name}</h1>
      <p className="mt-5 text-lg">{profile.bio}</p>
    </header>
  );
}

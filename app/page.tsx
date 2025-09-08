import prisma from "@/lib/prisma";
import Image from "next/image";

export default async function Home() {
  const users = await prisma.user.findMany();
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        {users.map((user) => (
          <div key={user.id}>
            <li>{user.username}</li>
            <Image
              width={50}
              height={50}
              src={user.imgPng}
              alt={`${user.username} avatar image`}
            />
          </div>
        ))}
      </main>
      <footer className="row-start-3 flex items-center justify-center">
        Challenge by{" "}
        <a href="https://www.frontendmentor.io?ref=challenge" target="_blank">
          Frontend Mentor
        </a>
        . Coded by <a href="https://github.com/hana1203">hana1203</a>.
      </footer>
    </div>
  );
}

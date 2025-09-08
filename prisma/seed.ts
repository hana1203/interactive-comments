import { PrismaClient } from "@/app/generated/prisma";

const prisma = new PrismaClient();

const userList = [
  {
    username: "juliusomo",
    imgPng: "/images/avatars/image-juliusomo.png",
    imgWebp: "/images/avatars/image-juliusomo.webp",
  },
  {
    username: "amyrobson",
    imgPng: "/images/avatars/image-amyrobson.png",
    imgWebp: "/images/avatars/image-amyrobson.webp",
  },
  {
    username: "maxblagun",
    imgPng: "/images/avatars/image-maxblagun.png",
    imgWebp: "/images/avatars/image-maxblagun.webp",
  },
  {
    username: "ramsesmiron",
    imgPng: "/images/avatars/image-ramsesmiron.png",
    imgWebp: "/images/avatars/image-ramsesmiron.webp",
  },
];

export async function main() {
  for (const user of userList) {
    await prisma.user.create({ data: user });
  }
}

main();

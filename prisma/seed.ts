import { PrismaClient } from "@/app/generated/prisma";

const prisma = new PrismaClient();

const userList = [
  {
    username: "juliusomo",
    image: {
      create: {
        png: "./public/images/avatars/image-juliusomo.png",
        webp: "./public/images/avatars/image-juliusomo.webp",
      },
    },
  },
  {
    username: "amyrobson",
    image: {
      create: {
        png: "./public//images/avatars/image-amyrobson.png",
        webp: "./public//images/avatars/image-amyrobson.webp",
      },
    },
  },
  {
    username: "maxblagun",
    image: {
      create: {
        png: "./public//images/avatars/image-maxblagun.png",
        webp: "./public//images/avatars/image-maxblagun.webp",
      },
    },
  },
  {
    username: "ramsesmiron",
    image: {
      create: {
        png: "./public/images/avatars/image-ramsesmiron.png",
        webp: "./public/images/avatars/image-ramsesmiron.webp",
      },
    },
  },
];

export async function main() {
  for (const user of userList) {
    await prisma.user.create({ data: user });
  }
}

main();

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

  const parent1 = {
    commenter: { connect: { username: "amyrobson" } },
    content:
      "Impressive! Though it seems the drag feature could be improved. But overall it looks incredible. You've nailed the design and the responsiveness at various breakpoints works really well.",
    score: 12,
  };

  const parent2 = {
    commenter: { connect: { username: "maxblagun" } },
    content:
      "Woah, your project looks awesome! How long have you been coding for? I'm still new, but think I want to dive into React as well soon. Perhaps you can give me an insight on where I can learn React? Thanks!",
    score: 5,
  };
  await prisma.comment.create({ data: parent1 });
  const parent2Comment = await prisma.comment.create({ data: parent2 });

  const parent2Child1 = {
    commenter: { connect: { username: "ramsesmiron" } },
    content:
      "If you're still new, I'd recommend focusing on the fundamentals of HTML, CSS, and JS before considering React. It's very tempting to jump ahead but lay a solid foundation first.",
    score: 4,
    parent: { connect: { id: parent2Comment.id } },
  };

  const parent2Child1Comment = await prisma.comment.create({
    data: parent2Child1,
  });

  const parent2Child1Child1 = {
    commenter: { connect: { username: "juliusomo" } },
    content:
      "I couldn't agree more with this. Everything moves so fast and it always seems like everyone knows the newest library/framework. But the fundamentals are what stay constant.",
    score: 2,
    parent: { connect: { id: parent2Child1Comment.id } },
  };
  await prisma.comment.create({ data: parent2Child1Child1 });
}

main();

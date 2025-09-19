"use server";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createComment(formData: FormData) {
  const loggedinUser = await prisma.user.findUnique({
    where: {
      username: "juliusomo",
    },
  });
  const newComment = formData.get("newcomment") as string;
  if (loggedinUser) {
    await prisma.comment.create({
      data: {
        commenterId: loggedinUser.id,
        content: newComment,
      },
    });
  }
  revalidatePath("/");
}

export async function createReply(parentId: string, formData: FormData) {
  const loggedinUser = await prisma.user.findUnique({
    where: {
      username: "juliusomo",
    },
  });
  const newComment = formData.get("newcomment") as string;
  if (loggedinUser) {
    await prisma.comment.create({
      data: {
        commenterId: loggedinUser.id,
        content: newComment,
        parentId,
      },
    });
  }
  revalidatePath("/");
}

export async function deleteComment(id: string) {
  const loggedinUser = await prisma.user.findUnique({
    where: {
      username: "juliusomo",
    },
  });
  if (loggedinUser) {
    await prisma.comment.delete({
      where: {
        id,
      },
    });
  }
  revalidatePath("/");
}

export async function updateComment(id: string, formData: FormData) {
  const loggedinUser = await prisma.user.findUnique({
    where: {
      username: "juliusomo",
    },
  });
  const updatedComment = formData.get("updatecomment") as string;
  if (loggedinUser) {
    await prisma.comment.update({
      where: {
        commenterId: loggedinUser.id,
        id,
      },
      data: {
        content: updatedComment,
      },
    });
  }
  revalidatePath("/");
}

export async function increaseScore(id: string) {
  const loggedinUser = await prisma.user.findUnique({
    where: {
      username: "juliusomo",
    },
  });
  if (loggedinUser) {
    await prisma.comment.update({
      where: {
        id,
      },
      data: {
        score: {
          increment: 1,
        },
      },
    });
  }
  revalidatePath("/");
}

export async function decreaseScore(id: string) {
  const loggedinUser = await prisma.user.findUnique({
    where: {
      username: "juliusomo",
    },
  });
  if (loggedinUser) {
    await prisma.comment.update({
      where: {
        id,
      },
      data: {
        score: {
          decrement: 1,
        },
      },
    });
  }
  revalidatePath("/");
}

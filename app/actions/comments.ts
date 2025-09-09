import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createComment(formData: FormData) {
  "use server";

  const loggedinUser = await prisma.user.findUnique({
    where: {
      username: "juliusomo",
    },
  });
  const newComment = formData.get("newcomment") as string;
  if (loggedinUser) {
    await prisma.comment.create({
      data: {
        content: newComment,
        commenterId: loggedinUser.id,
      },
    });
  }
  revalidatePath("/");
}

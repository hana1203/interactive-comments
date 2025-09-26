import prisma from "@/lib/prisma";
import CommentForm from "./components/CommentForm";
import { createComment } from "./actions/comments";
import CommentsList from "./components/CommentsList";

export default async function Home() {
  const loggedinUser = await prisma.user.findUnique({
    where: {
      username: "juliusomo",
    },
  });

  const comments = await prisma.comment.findMany({
    include: {
      commenter: true,
    },
  });

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 bg-neutral-grey-50 ">
      <main className="flex flex-col row-start-2 items-center sm:items-start">
        {loggedinUser && (
          <div className="flex flex-col gap-4">
            <CommentsList comments={comments} loggedinUser={loggedinUser} />
            <CommentForm
              loggedinUser={loggedinUser}
              postComment={{ type: "SEND", sendComment: createComment }}
            />
          </div>
        )}
      </main>
      <footer className="row-start-3 flex items-center justify-center">
        Challenge by
        <a href="https://www.frontendmentor.io?ref=challenge" target="_blank">
          Frontend Mentor
        </a>
        . Coded by <a href="https://github.com/hana1203">hana1203 </a>.
      </footer>
    </div>
  );
}

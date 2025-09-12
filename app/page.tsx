import prisma from "@/lib/prisma";
import { Fragment } from "react";
import CommentForm from "./components/CommentForm";
import { createComment } from "./actions/comments";
import CommentBox from "./components/CommentBox";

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

  function getParentCommentUsername(parentId: string) {
    const parentComment = comments.find((comment) => comment.id == parentId);
    return parentComment?.commenter.username;
  }

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        {comments.map((comment) => {
          return (
            <Fragment key={comment.id}>
              <div className={`${comment.parentId && `w-1`}`}>
                {loggedinUser && (
                  <CommentBox
                    comment={comment}
                    loggedinUserId={loggedinUser.id}
                    {...(comment.parentId !== null && {
                      replyingToUsername: getParentCommentUsername(
                        comment.parentId
                      ),
                    })}
                  />
                )}
                <textarea
                  id="newcomment"
                  name="newcomment"
                  placeholder="Add a comment... "
                  className="border-1 rounded"
                />
              </div>
            </Fragment>
          );
        })}
        <>
          {loggedinUser && (
            <CommentForm
              loggedinUser={loggedinUser}
              postComment={{ type: "SEND", sendComment: createComment }}
            />
          )}
        </>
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

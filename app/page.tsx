import prisma from "@/lib/prisma";
import Image from "next/image";
import plusIcon from "../public/images/icon-plus.svg";
import minusIcon from "../public/images/icon-minus.svg";
import { Fragment } from "react";
import CommentForm from "./components/CommentForm";
import { createComment } from "./actions/comments";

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
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        {comments.map((comment) => {
          return (
            <Fragment key={comment.id}>
              {comment.parentId && <div className="w-2 ml-2"></div>}
              <div className={`border-1 ${comment.parentId && "ml-4"} flex`}>
                <div className="flex flex-col">
                  <button>
                    <Image src={plusIcon} alt="add score" />
                  </button>
                  <span>{comment.score}</span>
                  <button>
                    <Image src={minusIcon} alt="subtract score" />
                  </button>
                </div>
                <div>
                  <div className="flex">
                    <Image
                      width={50}
                      height={50}
                      src={comment.commenter.imgPng}
                      alt={`${comment.commenter.username} avatar image`}
                    />
                    <span>{comment.commenter.username}</span>
                    {loggedinUser &&
                      loggedinUser.id == comment.commenter.id && (
                        <span className="inline-flex items-center rounded-[2px] bg-indigo-400/10 px-1 text-xs font-medium text-indigo-400 inset-ring inset-ring-indigo-400/30">
                          you
                        </span>
                      )}
                    <span>{comment.createdAt.toLocaleDateString()}</span>
                    {/* A place for Reply, Edit, Delete */}
                  </div>
                  <div>{comment.content}</div>
                </div>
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

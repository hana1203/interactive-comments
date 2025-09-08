import prisma from "@/lib/prisma";
import Image from "next/image";
import plusIcon from "../public/images/icon-plus.svg";
import minusIcon from "../public/images/icon-minus.svg";

export default async function Home() {
  const comments = await prisma.comment.findMany({
    include: {
      commenter: true,
    },
  });
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        {comments.map((comment) => (
          <div key={comment.id}>
            <div>
              <button>
                <Image src={plusIcon} alt="add score" />
              </button>
              <span>{comment.score}</span>
              <button>
                <Image src={minusIcon} alt="subtract score" />
              </button>
            </div>
            <div>
              <div>
                <Image
                  width={50}
                  height={50}
                  src={comment.commenter.imgPng}
                  alt={`${comment.commenter.username} avatar image`}
                />
                <span>{comment.commenter.username}</span>
                <span>{comment.createdAt.toLocaleDateString()}</span>
                {/* A place for Reply, Edit, Delete */}
              </div>
              <div>{comment.content}</div>
            </div>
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

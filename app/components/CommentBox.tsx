"use client";
import Image from "next/image";
import plusIcon from "../../public/images/icon-plus.svg";
import minusIcon from "../../public/images/icon-minus.svg";
import editIcon from "../../public/images/icon-edit.svg";
import deleteIcon from "../../public/images/icon-delete.svg";
import replyIcon from "../../public/images/icon-reply.svg";
import { useState } from "react";

interface Props {
  comment: {
    commenter: {
      imgPng: string;
      username: string;
      id: string;
      imgWebp: string;
    };
    parentId: string | null;
    score: number;
    id: string;
    createdAt: Date;
    content: string;
    commenterId: string;
  };
  loggedinUserId: string;

  replyingToUsername?: string;
}

const CommentBox = ({ comment, loggedinUserId, replyingToUsername }: Props) => {
  const [openReplyCommentForm, setOpenReplyCommentForm] =
    useState<boolean>(false);
  function handleOpenReplyCommentForm() {
    setOpenReplyCommentForm(!openReplyCommentForm);
  }

  return (
    <div className={`border-1 ${comment.parentId && "ml-8"} flex`}>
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
            width={30}
            height={30}
            src={comment.commenter.imgPng}
            alt={`${comment.commenter.username} avatar image`}
          />
          <span>{comment.commenter.username}</span>
          {loggedinUserId == comment.commenter.id && (
            <span className="inline-flex items-center rounded-[2px] bg-indigo-400/10 px-1 text-xs font-medium text-indigo-400 inset-ring inset-ring-indigo-400/30">
              you
            </span>
          )}
          <span>{comment.createdAt.toLocaleDateString()}</span>
          {loggedinUserId == comment.commenter.id ? (
            <>
              <button>
                <Image src={deleteIcon} alt="delete" />
                Delete
              </button>
              <button>
                <Image src={editIcon} alt="edit" />
                Ediit
              </button>
            </>
          ) : (
            <button onClick={handleOpenReplyCommentForm}>
              <Image src={replyIcon} alt="reply" />
              Reply
            </button>
          )}
        </div>
        <div>
          {comment.parentId && <span>@{replyingToUsername} </span>}
          {comment.content}
        </div>
      </div>
    </div>
  );
};

export default CommentBox;

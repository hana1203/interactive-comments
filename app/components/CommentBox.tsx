"use client";
import Image from "next/image";
import plusIcon from "../../public/images/icon-plus.svg";
import minusIcon from "../../public/images/icon-minus.svg";
import editIcon from "../../public/images/icon-edit.svg";
import deleteIcon from "../../public/images/icon-delete.svg";
import replyIcon from "../../public/images/icon-reply.svg";
import { useCallback } from "react";
import { Comment } from "../types/comment";
import { User } from "../types/user";

interface Props {
  comment: Comment;
  loggedinUser: User;
  onClickReply?: (commentId: string) => void;
  replyingToUsername?: string;
}

const CommentBox = ({
  comment,
  loggedinUser,
  onClickReply,
  replyingToUsername,
}: Props) => {
  const handleOpenReplyCommentForm = useCallback(() => {
    onClickReply?.(comment.id);
  }, [onClickReply, comment.id]);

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
          {loggedinUser.id == comment.commenter.id && (
            <span className="inline-flex items-center rounded-[2px] bg-indigo-400/10 px-1 text-xs font-medium text-indigo-400 inset-ring inset-ring-indigo-400/30">
              you
            </span>
          )}
          <span>{comment.createdAt.toLocaleDateString()}</span>
          {loggedinUser.id == comment.commenter.id ? (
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

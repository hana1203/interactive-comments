"use client";
import Image from "next/image";
import plusIcon from "../../public/images/icon-plus.svg";
import minusIcon from "../../public/images/icon-minus.svg";
import editIcon from "../../public/images/icon-edit.svg";
import deleteIcon from "../../public/images/icon-delete.svg";
import replyIcon from "../../public/images/icon-reply.svg";
import { Comment } from "../types/comment";
import { User } from "../types/user";
import CommentForm from "./CommentForm";
import { updateComment } from "../actions/comments";

interface Props {
  comment: Comment;
  loggedinUser: User;
  isOpenEditForm: boolean;
  onAddScore: (commentId: string) => void;
  onSubtractScore: (commentId: string) => void;
  onClickReply?: (commentId: string) => void;
  onClickEditComment?: (commentId: string) => void;
  onDeleteComment?: (commentId: string) => void;
  replyingToUsername?: string;
}

const CommentBox = ({
  comment,
  loggedinUser,
  onAddScore,
  onSubtractScore,
  onClickReply,
  isOpenEditForm,
  onClickEditComment,
  onDeleteComment,
  replyingToUsername,
}: Props) => {
  return (
    <div className={`border-1 flex`}>
      <div className="flex flex-col">
        <button onClick={() => onAddScore(comment.id)}>
          <Image src={plusIcon} alt="add score" />
        </button>
        <span>{comment.score}</span>
        <button onClick={() => onSubtractScore(comment.id)}>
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
              <button onClick={() => onDeleteComment?.(comment.id)}>
                <Image src={deleteIcon} alt="delete" />
                Delete
              </button>
              <button onClick={() => onClickEditComment?.(comment.id)}>
                <Image src={editIcon} alt="edit" />
                Edit
              </button>
            </>
          ) : (
            <button onClick={() => onClickReply?.(comment.id)}>
              <Image src={replyIcon} alt="reply" />
              Reply
            </button>
          )}
        </div>
        {isOpenEditForm ? (
          <CommentForm
            loggedinUser={loggedinUser}
            postComment={{
              type: "UPDATE",
              ...(replyingToUsername && {
                originalReplyingTo: replyingToUsername,
              }),
              originalContent: comment.content,
              updateComment: (formData) => updateComment(comment.id, formData),
            }}
          />
        ) : (
          <div>
            {comment.parentId && <span>@{replyingToUsername} </span>}
            {comment.content}
          </div>
        )}
      </div>
    </div>
  );
};

export default CommentBox;

"use client";
import Image from "next/image";
import { Comment } from "../types/comment";
import { User } from "../types/user";
import CommentForm from "./CommentForm";
import { updateComment } from "../actions/comments";
import { Button } from "@/components/ui/button";
import SvgIconReply from "@/public/icons/IconReply";
import SvgIconEdit from "@/public/icons/IconEdit";
import SvgIconPlus from "@/public/icons/IconPlus";
import SvgIconMinus from "@/public/icons/IconMinus";
import DeleteDialogButton from "./DeleteDialogButton";

interface Props {
  comment: Comment;
  loggedinUser: User;
  isOpenEditForm: boolean;
  onAddScore: (commentId: string) => void;
  onSubtractScore: (commentId: string) => void;
  onOpenReplyForm?: (commentId: string) => void;
  onOpenEditForm?: (commentId: string) => void;
  onDeleteComment?: (commentId: string) => void;
  replyingToUsername?: string;
}

const CommentBox = ({
  comment,
  loggedinUser,
  onAddScore,
  onSubtractScore,
  onOpenReplyForm,
  isOpenEditForm,
  onOpenEditForm,
  onDeleteComment,
  replyingToUsername,
}: Props) => {
  function handleEditComment(commentId: string, formData: FormData) {
    try {
      updateComment(commentId, formData);
      onOpenEditForm?.(commentId);
    } catch (error) {
      console.error(error);
    }
  }
  return (
    <div
      className={`flex gap-5 p-4 rounded-sm bg-white text-neutral-grey-500 `}
    >
      <div className="shrink-0 h-4/5 flex flex-col items-center bg-neutral-grey-50 rounded-md">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onAddScore(comment.id)}
        >
          <SvgIconPlus />
        </Button>
        <span className="text-primary-purple-600 font-bold">
          {comment.score}
        </span>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onSubtractScore(comment.id)}
        >
          <SvgIconMinus />
        </Button>
      </div>
      <div className="grow">
        <div className="flex gap-4 items-center pb-2">
          <Image
            width={35}
            height={35}
            src={comment.commenter.imgPng}
            alt={`${comment.commenter.username} avatar image`}
          />
          <span className="font-semibold text-neutral-grey-800">
            {comment.commenter.username}
          </span>
          {loggedinUser.id == comment.commenter.id && (
            <span className="inline-flex px-1.5 pb-1 text-xs font-medium bg-primary-purple-600 text-white rounded-xs">
              you
            </span>
          )}
          <span>{comment.createdAt.toLocaleDateString()}</span>
          {loggedinUser.id == comment.commenter.id ? (
            <div className="ml-auto">
              <DeleteDialogButton
                onDeleteComment={() => onDeleteComment?.(comment.id)}
              />
              <Button
                variant="purpleText"
                onClick={() => onOpenEditForm?.(comment.id)}
              >
                <SvgIconEdit />
                Edit
              </Button>
            </div>
          ) : (
            <div className="ml-auto">
              <Button
                variant="purpleText"
                onClick={() => onOpenReplyForm?.(comment.id)}
              >
                <SvgIconReply />
                Reply
              </Button>
            </div>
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
              updateComment: (formData) =>
                handleEditComment(comment.id, formData),
            }}
          />
        ) : (
          <div>
            {comment.parentId && (
              <span className="text-primary-purple-600 font-semibold">
                @{replyingToUsername}{" "}
              </span>
            )}
            {comment.content}
          </div>
        )}
      </div>
    </div>
  );
};

export default CommentBox;

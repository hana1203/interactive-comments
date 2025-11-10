"use client";
import { useMemo, useState } from "react";
import CommentBox from "./CommentBox";
import CommentForm from "./CommentForm";
import {
  createReply,
  decreaseScore,
  deleteComment,
  increaseScore,
} from "../actions/comments";
import { User } from "../types/user";
import { Comment } from "../types/comment";

interface Props {
  comments: Comment[];
  loggedinUser: User;
}

function sortByCreatedAtAsc(a: Comment, b: Comment) {
  return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
}
function sortByCount(a: Comment, b: Comment) {
  return b.score - a.score;
}

const CommentsList = ({ comments, loggedinUser }: Props) => {
  const { childrenByParentId, rootComments, commentsById } = useMemo(() => {
    const grouped: Record<string, Comment[]> = {};
    const roots: Comment[] = [];
    const byId: Record<string, Comment> = {};

    comments.forEach((comment) => {
      byId[comment.id] = comment;
      if (comment.parentId) {
        (grouped[comment.parentId] ??= []).push(comment);
      } else {
        roots.push(comment);
      }
    });

    return {
      childrenByParentId: grouped,
      rootComments: roots,
      commentsById: byId,
    };
  }, [comments]);

  function getParentCommentUsername(parentId: string) {
    const parentComment = commentsById[parentId];
    return parentComment?.commenter.username;
  }

  const commentsByOtherUsersObj: Record<string, boolean> = {};
  comments
    .filter((c) => loggedinUser.id !== c.commenterId)
    .forEach((comment) => (commentsByOtherUsersObj[comment.id] = false));

  const commentsByMySelfObj: Record<string, boolean> = {};
  comments
    .filter((c) => loggedinUser.id === c.commenterId)
    .forEach((c) => (commentsByMySelfObj[c.id] = false));

  const [isOpenReplyForm, setIsOpenReplyForm] = useState<
    Record<string, boolean>
  >(commentsByOtherUsersObj);

  const [isOpenEditForm, setIsOpenEditForm] = useState(commentsByMySelfObj);

  function handleOpenReplyForm(commentId: string) {
    setIsOpenReplyForm({
      ...isOpenReplyForm,
      [commentId]: !isOpenReplyForm[commentId],
    });
  }
  function handleOpenEditForm(commentId: string) {
    setIsOpenEditForm({
      ...isOpenEditForm,
      [commentId]: !isOpenEditForm[commentId],
    });
  }

  function handleReplyComment(commentId: string, formData: FormData) {
    try {
      createReply(commentId, formData);
      setIsOpenReplyForm({
        ...isOpenReplyForm,
        [commentId]: false,
      });
    } catch (error) {
      console.error(error);
    }
  }

  function renderChildren(
    commentsToRender: Comment[],
    parentId: string | null = null
  ) {
    const sortedComments =
      parentId === null
        ? [...commentsToRender].sort(sortByCount)
        : [...commentsToRender].sort(sortByCreatedAtAsc);

    return (
      <>
        {sortedComments.map((comment) => {
          const children = childrenByParentId[comment.id];
          const isReplyTarget = isOpenReplyForm[comment.id] === true;
          const isOpenEditFormTarget = isOpenEditForm[comment.id] === true;
          const parentComment = comment.parentId
            ? commentsById[comment.parentId]
            : null;
          const isParentRoot = parentComment?.parentId === null;
          const childWrapperClassName = [
            "flex flex-col gap-4",
            isParentRoot
              ? "border-0"
              : "border-l-2 border-neutral-grey-100 ml-8 pl-8",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <div key={comment.id} className="w-full flex flex-col gap-4">
              <CommentBox
                comment={comment}
                loggedinUser={loggedinUser}
                onAddScore={increaseScore}
                onSubtractScore={decreaseScore}
                onOpenReplyForm={handleOpenReplyForm}
                isOpenEditForm={isOpenEditFormTarget}
                onOpenEditForm={handleOpenEditForm}
                onDeleteComment={deleteComment}
                {...(comment.parentId !== null && {
                  replyingToUsername: getParentCommentUsername(
                    comment.parentId
                  ),
                })}
              />
              {isReplyTarget && (
                <CommentForm
                  loggedinUser={loggedinUser}
                  postComment={{
                    type: "REPLY",
                    replyComment: (formData) =>
                      handleReplyComment(comment.id, formData),
                    originalReplyingTo: comment.commenter.username,
                  }}
                />
              )}
              {children?.length > 0 && (
                <div className={childWrapperClassName}>
                  {renderChildren(children, comment.id)}
                </div>
              )}
            </div>
          );
        })}
      </>
    );
  }
  return <>{renderChildren(rootComments, null)}</>;
};

export default CommentsList;

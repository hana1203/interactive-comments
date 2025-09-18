"use client";
import { useState } from "react";
import CommentBox from "./CommentBox";
import CommentForm from "./CommentForm";
import { createReply } from "../actions/comments";
import { User } from "../types/user";
import { Comment } from "../types/comment";

interface Props {
  comments: Comment[];
  loggedinUser: User;
}

const CommentsList = ({ comments, loggedinUser }: Props) => {
  const childrenByParentId: Record<string, Comment[]> = {};
  const rootComments: Comment[] = [];
  comments.forEach((comment) => {
    if (comment.parentId) {
      (childrenByParentId[comment.parentId] ??= []).push(comment);
    } else {
      rootComments.push(comment);
    }
  });

  function getParentCommentUsername(parentId: string) {
    const parentComment = comments.find((comment) => comment.id == parentId);
    return parentComment?.commenter.username;
  }
  function sortByCreatedAtAsc(a: Comment, b: Comment) {
    return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
  }
  rootComments.sort(sortByCreatedAtAsc);
  Object.values(childrenByParentId).forEach((arr) =>
    arr.sort(sortByCreatedAtAsc)
  );

  const commentsByOtherUsers = comments.filter(
    (c) => loggedinUser.id !== c.commenterId
  );
  const initObj: Record<string, boolean> = {};
  commentsByOtherUsers.forEach((comment) => (initObj[comment.id] = false));
  const [isOpenReplyForm, setIsOpenReplyForm] =
    useState<Record<string, boolean>>(initObj);

  function handleClickReply(commentId: string) {
    setIsOpenReplyForm({
      ...isOpenReplyForm,
      [commentId]: !isOpenReplyForm[commentId],
    });
  }

  function renderChildren(comments: Comment[]) {
    return (
      <>
        {comments.map((comment) => {
          const children = childrenByParentId[comment.id];
          const isReplyTarget = isOpenReplyForm[comment.id] === true;
          let firstChildrenFlag = false;
          for (const root of rootComments) {
            if (root.id === comment.parentId) {
              firstChildrenFlag = true;
            }
          }
          return (
            <div key={comment.id} className="w-full border-2 border-amber-300">
              <CommentBox
                comment={comment}
                loggedinUser={loggedinUser}
                onClickReply={handleClickReply}
                {...(comment.parentId !== null && {
                  replyingToUsername: getParentCommentUsername(
                    comment.parentId
                  ),
                })}
              />
              {isReplyTarget && (
                <div className="mt-2">
                  <CommentForm
                    loggedinUser={loggedinUser}
                    postComment={{
                      type: "REPLY",
                      replyComment: (formData) =>
                        createReply(comment.id, formData),
                    }}
                  />
                </div>
              )}
              {children?.length > 0 && (
                <div
                  className={`${
                    firstChildrenFlag
                      ? "border-0"
                      : "border-2 border-red-300 ml-8"
                  }`}
                >
                  {renderChildren(children)}
                </div>
              )}
            </div>
          );
        })}
      </>
    );
  }
  return <>{renderChildren(rootComments)}</>;
};

export default CommentsList;

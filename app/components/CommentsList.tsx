"use client";
import { useState } from "react";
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
  function sortByCount(a: Comment, b: Comment) {
    return b.score - a.score;
  }
  // TODO: 루트 상위 부모는 카운트 순서대로 정렬, 하위 레벨은 시간 순대로 정렬
  // TODO: 시간 표현법 ago로 변경

  rootComments.sort(sortByCount);
  Object.values(childrenByParentId).forEach((arr) =>
    arr.sort(sortByCreatedAtAsc)
  );
  console.log(rootComments, "루트");
  console.log(childrenByParentId, "칠드런");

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

  function renderChildren(comments: Comment[]) {
    return (
      <>
        {comments.map((comment) => {
          const children = childrenByParentId[comment.id];
          const isReplyTarget = isOpenReplyForm[comment.id] === true;
          const isOpenEditFormTarget = isOpenEditForm[comment.id] === true;
          let firstChildrenFlag = false;
          for (const root of rootComments) {
            if (root.id === comment.parentId) {
              firstChildrenFlag = true;
            }
          }
          return (
            <div key={comment.id} className="w-full  flex flex-col gap-4">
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
                <div
                  className={`flex flex-col gap-4 ${
                    firstChildrenFlag
                      ? "border-0"
                      : "border-l-2 border-neutral-grey-100 ml-8 pl-8"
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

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
  function getParentCommentUsername(parentId: string) {
    const parentComment = comments.find((comment) => comment.id == parentId);
    return parentComment?.commenter.username;
  }

  const commentsByOtherUsers = comments.filter(
    (c) => loggedinUser.id !== c.commenterId
  );
  const objForCommentId: Record<string, boolean> = {};
  commentsByOtherUsers.forEach(
    (comment) => (objForCommentId[comment.id] = false)
  );

  const [replyTargets, setReplyTargets] =
    useState<Record<string, boolean>>(objForCommentId);

  function handleClickReply(commentId: string) {
    setReplyTargets({
      ...replyTargets,
      [commentId]: !replyTargets[commentId],
    });
  }
  return (
    <>
      {comments.map((comment) => {
        const isReplyTarget = replyTargets[comment.id] === true;
        return (
          <div key={comment.id} className="w-full border-2 border-amber-300">
            <CommentBox
              comment={comment}
              loggedinUser={loggedinUser}
              onClickReply={handleClickReply}
              {...(comment.parentId !== null && {
                replyingToUsername: getParentCommentUsername(comment.parentId),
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
          </div>
        );
      })}
    </>
  );
};

export default CommentsList;

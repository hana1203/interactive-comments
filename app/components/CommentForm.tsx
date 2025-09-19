"use client";
import Form from "next/form";
import Image from "next/image";
import { User } from "../types/user";
import { useState } from "react";

type SendComment = {
  type: "SEND";
  sendComment: (formData: FormData) => void;
};
type ReplyComment = {
  type: "REPLY";
  replyComment: (formData: FormData) => void;
  originalReplyingTo: string;
};
type UpdateComment = {
  type: "UPDATE";
  updateComment: (formData: FormData) => void;
  originalContent: string;
  originalReplyingTo?: string;
};
type PostComment = ReplyComment | SendComment | UpdateComment;

interface Props {
  loggedinUser: User;
  postComment: PostComment;
}

const CommentForm = ({ loggedinUser, postComment }: Props) => {
  function linkPostComment(formData: FormData) {
    const fieldName =
      postComment.type === "UPDATE" ? "updatecomment" : "newcomment";
    const rawValue = (formData.get(fieldName) as string) ?? "";
    const strippedValue = rawValue.replace(/^@\w+\s+/, "");
    formData.set(fieldName, strippedValue);
    switch (postComment.type) {
      case "SEND":
        return postComment.sendComment(formData);
      case "REPLY":
        return postComment.replyComment(formData);
      case "UPDATE":
        return postComment.updateComment(formData);
    }
  }

  function initTextValue() {
    switch (postComment.type) {
      case "REPLY":
        return `@${postComment.originalReplyingTo} `;
      case "UPDATE":
        return `${
          postComment.originalReplyingTo
            ? `@${postComment.originalReplyingTo}`
            : ""
        } ${postComment.originalContent}`;
      case "SEND":
        return "";
    }
  }

  const [textAreaValue, setTextAreaValue] = useState(initTextValue);

  function handleChangeTextAreaValue(
    event: React.ChangeEvent<HTMLTextAreaElement>
  ) {
    if (postComment.type === "UPDATE" || postComment.type === "REPLY") {
      setTextAreaValue(event.target.value);
    }
  }

  return (
    <Form action={linkPostComment} className="border-1">
      <div
        className={`flex ${
          postComment.type === "UPDATE" ? "flex-col items-end" : "flex-row"
        }`}
      >
        {loggedinUser && postComment.type !== "UPDATE" && (
          <Image
            width={50}
            height={50}
            src={loggedinUser.imgPng}
            alt={`${loggedinUser.username} avatar image`}
          />
        )}
        <textarea
          id={postComment.type === "UPDATE" ? "updatecomment" : "newcomment"}
          name={postComment.type === "UPDATE" ? "updatecomment" : "newcomment"}
          placeholder={postComment.type === "UPDATE" ? "" : "Add a comment... "}
          className="w-full border-1 rounded"
          {...((postComment.type === "UPDATE" ||
            postComment.type === "REPLY") && {
            value: textAreaValue,
          })}
          {...((postComment.type === "UPDATE" ||
            postComment.type === "REPLY") && {
            onChange: handleChangeTextAreaValue,
          })}
        />
        <button type="submit">{postComment.type}</button>
      </div>
    </Form>
  );
};

export default CommentForm;

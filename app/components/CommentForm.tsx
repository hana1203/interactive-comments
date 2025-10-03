"use client";
import Form from "next/form";
import Image from "next/image";
import { User } from "../types/user";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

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
    const strippedValue = rawValue.replace(/^@\w+,\s+/, "");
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

  function linkPostCommentAfterSubmit(formData: FormData) {
    try {
      linkPostComment(formData);
      if (postComment.type === "SEND") {
        setTextAreaValue("");
      }
    } catch (error) {
      console.error(error);
    }
  }

  function initTextValue() {
    switch (postComment.type) {
      case "REPLY":
        return `@${postComment.originalReplyingTo}, `;
      case "UPDATE":
        return `${
          postComment.originalReplyingTo
            ? `@${postComment.originalReplyingTo}, `
            : ""
        } ${postComment.originalContent}`;
      case "SEND":
        return "";
    }
  }

  const [textAreaValue, setTextAreaValue] = useState(initTextValue);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (!textareaRef.current) return;
    if (postComment.type === "SEND") return;
    const element = textareaRef.current;
    const valueLength = element.value.length;
    element.focus();
    element.setSelectionRange(valueLength, valueLength);
  }, [postComment.type]);

  function handleChangeTextAreaValue(
    event: React.ChangeEvent<HTMLTextAreaElement>
  ) {
    setTextAreaValue(event.target.value);
  }

  return (
    <Form
      action={linkPostCommentAfterSubmit}
      className={`w-full rounded-sm bg-white ${
        postComment.type === "SEND" ? "m-0" : "-mt-2"
      }`}
    >
      <div
        className={`flex gap-4 ${
          postComment.type === "UPDATE"
            ? "flex-col items-end pt-4"
            : "flex-row p-4"
        } `}
      >
        {loggedinUser && postComment.type !== "UPDATE" && (
          <div>
            <Image
              width={50}
              height={0}
              src={loggedinUser.imgPng}
              alt={`${loggedinUser.username} avatar image`}
            />
          </div>
        )}
        <Textarea
          id={postComment.type === "UPDATE" ? "updatecomment" : "newcomment"}
          name={postComment.type === "UPDATE" ? "updatecomment" : "newcomment"}
          placeholder={postComment.type === "UPDATE" ? "" : "Add a comment... "}
          className="w-full rounded"
          ref={textareaRef}
          value={textAreaValue}
          onChange={handleChangeTextAreaValue}
        />
        <Button
          type="submit"
          variant="purpleFilled"
          disabled={textAreaValue.length === 0}
        >
          {postComment.type}
        </Button>
      </div>
    </Form>
  );
};

export default CommentForm;

"use client";
import Form from "next/form";
import Image from "next/image";

type SendComment = {
  type: "SEND";
  sendComment: (formData: FormData) => void;
};
type ReplyComment = {
  type: "REPLY";
  replyComment: (formData: FormData) => void;
};

type PostComment = ReplyComment | SendComment;

interface User {
  imgPng: string;
  username: string;
  id: string;
  imgWebp: string;
}

interface Props {
  loggedinUser: User;
  postComment: PostComment;
}

const CommentForm = ({ loggedinUser, postComment }: Props) => {
  function linkPostComment(formData: FormData) {
    switch (postComment.type) {
      case "SEND":
        return postComment.sendComment(formData);
      case "REPLY":
        return postComment.replyComment(formData);
    }
  }

  return (
    <Form action={linkPostComment}>
      <div>
        {loggedinUser && (
          <Image
            width={50}
            height={50}
            src={loggedinUser.imgPng}
            alt={`${loggedinUser.username} avatar image`}
          />
        )}
        <textarea
          id="newcomment"
          name="newcomment"
          placeholder="Add a comment... "
        />
        <button type="submit">{postComment.type}</button>
      </div>
    </Form>
  );
};

export default CommentForm;

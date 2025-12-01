import { useRef } from "react";
import { useContext } from "react";
import { PostList } from "../store/post-list-store";

function CreatePost() {
  const userId = useRef();
  const postTitle = useRef();
  const postBody = useRef();
  const postReaction = useRef();
  const tags = useRef();

  const { addPost } = useContext(PostList);

  const handleSubmit = (event) => {
    event.preventDefault();

    const newPost = {
      title: postTitle.current.value,
      body: postBody.current.value,
      tags: tags.current.value.split(" "),
      reactions: postReaction.current.value,
      userID: userId.current.value,
    };

    console.log(newPost);

    postTitle.current.value = "";
    postBody.current.value = "";
    tags.current.value = "";
    postReaction.current.value = "";
    userId.current.value = "";

    addPost(newPost);
  };

  return (
    <form className="create-post" onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="userId" className="form-label">
          Enter your user id
        </label>
        <input
          ref={userId}
          type="text"
          className="form-control"
          id="userId"
          placeholder="Your User ID"
        />
      </div>
      <div className="mb-3">
        <label htmlFor="title" className="form-label">
          Post Title
        </label>
        <input
          ref={postTitle}
          type="text"
          className="form-control"
          id="title"
          placeholder="Enter Title"
        />
      </div>
      <div className="mb-3">
        <label htmlFor="body" className="form-label">
          Post Content
        </label>
        <textarea
          ref={postBody}
          type="text"
          rows="4"
          className="form-control"
          id="body"
          placeholder="Tell us more about it"
        />
      </div>
      <div className="mb-3">
        <label htmlFor="reaction" className="form-label">
          No Of Reaction
        </label>
        <input
          ref={postReaction}
          type="text"
          className="form-control"
          id="reaction"
          placeholder="How many people reacted?"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="tags" className="form-label">
          Enter your Hashtags here
        </label>
        <input
          ref={tags}
          type="text"
          className="form-control"
          id="tags"
          placeholder="Please Enter tags using space"
        />
      </div>

      <button type="submit" className="btn btn-primary">
        Post
      </button>
    </form>
  );
}

export default CreatePost;

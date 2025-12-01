import { act, createContext, useReducer } from "react";

export const PostList = createContext({
  postList: [],
  addPost: () => {},
  deletePost: () => {},
});

const postListReducer = (currentPostList, action) => {
  let newPostList = currentPostList;

  if (action.type === "ADD") {
    newPostList = [action.payload, ...currentPostList];
    // newPostList = [
    //   ...currentPostList,
    //   {
    //     id: action.payload.id, //Date.now().toString(),
    //     title: action.payload.title,
    //     body: action.payload.body,
    //     tags: action.payload.tags, //action.payload.tags.split(" "),
    //     reactions: action.payload.reactions,
    //     userID: action.payload.userID,
    //   },
    // ];
  } else if (action.type === "DELETE") {
    newPostList = currentPostList.filter(
      (post) => post.id !== action.payload.id
    );
  }
  return newPostList;
};

const PostListProvider = ({ children }) => {
  const addPost = (newPost) => {
    dispatchPostList({
      type: "ADD",
      payload: {
        id: Math.random().toString(), //Date.now().toString()
        title: newPost.title,
        body: newPost.body,
        tags: newPost.tags,
        reactions: newPost.reactions,
        userID: newPost.userID,
      },
    });
  };

  const deletePost = (postId) => {
    dispatchPostList({
      type: "DELETE",
      // id: postId, or
      payload: {
        id: postId,
      },
    });
  };

  const [postList, dispatchPostList] = useReducer(
    postListReducer,
    [] //DEFAULT_POST_LIST
  );

  return (
    <PostList.Provider value={{ postList, addPost, deletePost }}>
      {children}
    </PostList.Provider>
  );
};
const DEFAULT_POST_LIST = [
  {
    id: "1",
    title: "Going to Mumbai",
    body: "Hi Friends, I am going to Mumbai for my vacations. Hope to enjoy a lot. Peace out.",
    reactions: 1,
    userID: "1",
    tags: ["vacation", "Mumbai", "Enjoying", "Family"],
  },
  {
    id: "2",
    title: "Pass ho gye bhai",
    body: "4 saal ki masti k baad bhi ho gaye paas. hard to believe.",
    reactions: 5,
    userID: "1",
    tags: ["Grace", "Passing", "Family"],
  },
];
export default PostListProvider;

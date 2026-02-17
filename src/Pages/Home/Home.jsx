import axios from "axios";
import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import CreatePost from "../../Component/CreatePost/CreatePost";
import PostOptions from "../../Component/PostOptions/PostOptions";
import { UserContext } from "../../Context/UserContext";

export default function Home() {
  const { user } = useContext(UserContext);
  const userLoginID = user?._id;

  const [pageNumber, setPage] = useState(1);

  async function getAllPosts() {
    const { data } = await axios.get(
      `https://linked-posts.routemisr.com/posts?limit=50&sort=-createdAt&page=${pageNumber}`,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    return data.posts;
  }

  const { data: posts, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["posts", pageNumber],
    queryFn: getAllPosts,
  });

  if (isLoading) {
    return (
      <div className="container mx-auto max-w-2xl p-4">
        <p className="text-center text-gray-500">Loading your feed...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container mx-auto max-w-2xl p-4">
        <p className="text-center text-red-500">
          {error?.message || "Something went wrong"}
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-2xl p-4">
      <h1 className="text-2xl font-bold mb-6">Timeline</h1>

      <CreatePost refetch={refetch} />

      {posts?.length > 0 ? (
        posts.map((post) => {
          const userPostId = post.user?._id;

          return (
            <div
              key={post._id}
              className="relative bg-white rounded-2xl shadow-sm border p-5 mb-6 hover:shadow-md transition"
            >
              <div className="absolute top-4 right-4">
                {userPostId === userLoginID && (
                  <PostOptions
                    postId={post._id}
                    postBody={post.body}
                    postImage={post.image}
                    refetch={refetch}
                  />
                )}
              </div>

              <div className="flex items-center gap-3 mb-4">
                <img
                  src={post.user?.photo}
                  className="w-12 h-12 rounded-full object-cover border"
                  alt={post.user?.name}
                />

                <div>
                  <h4 className="font-semibold text-gray-900">
                    {post.user?.name}
                  </h4>
                  <span className="text-xs text-gray-500">
                    {new Date(post.createdAt).toLocaleDateString()} •{" "}
                    {new Date(post.createdAt).toLocaleTimeString()}
                  </span>
                </div>
              </div>

              {post.body && (
                <p className="text-gray-800 leading-relaxed mb-4 text-[15px]">
                  {post.body}
                </p>
              )}

              {post.image && (
                <img
                  src={post.image}
                  className="w-full max-h-[400px] object-cover rounded-xl mb-4"
                  alt="Post"
                />
              )}

              <hr className="my-4" />

              <div className="bg-gray-50 p-4 rounded-xl">
                <div className="flex justify-between items-center mb-3">
                  <h5 className="text-sm font-semibold text-blue-600">
                    Comments ({post.comments?.length || 0})
                  </h5>

                  <Link
                    to={"/postDetails/" + post._id}
                    className="text-sm font-medium text-blue-600 hover:underline"
                  >
                    Post Details
                  </Link>
                </div>

                {post.comments?.slice(0, 2).map((comment) => (
                  <div
                    key={comment._id}
                    className="flex gap-3 mb-3 items-start"
                  >
                    <img
                      src={
                        comment.commentCreator?.photo ||
                        "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                      }
                      className="w-8 h-8 rounded-full object-cover"
                      alt="User"
                      onError={(e) => {
                        e.target.src =
                          "https://cdn-icons-png.flaticon.com/512/149/149071.png";
                      }}
                    />

                    <div className="bg-white p-3 rounded-lg shadow-sm flex-1">
                      <span className="font-semibold text-xs block mb-1">
                        {comment.commentCreator?.name}
                      </span>
                      <p className="text-sm text-gray-700">
                        {comment.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {Array.from({ length: 10 }).map((el, i) => {
                return (
                  <li key={i}>
                    <a
                      onClick={(e) => {
                        setPage(e.target.innerHTML);
                      }}
                      href="#"
                      className="flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading font-medium rounded-s-base text-sm px-3 h-9 focus:outline-none"
                    >
                      {i + 1}
                    </a>
                  </li>
                );
              })}
            </div>
          );
        })
      ) : (
        <p className="text-center text-gray-500">No posts available.</p>
      )}
    </div>
  );
}

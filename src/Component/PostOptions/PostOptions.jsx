import axios from "axios";
import React, { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export default function PostOptions({ postId, postBody, postImage,refetch }) {
  const { register, handleSubmit, reset } = useForm({
    defaultValues: { body: postBody },
  });
  const fileInput = useRef();

  const [open, setOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  async function handleDeletePost() {
    setIsDeleting(true);
    try {
      const { data } = await axios.delete(
        `https://linked-posts.routemisr.com/posts/${postId}`,
        { headers: { token: localStorage.getItem("token") } }
      );

      if (data.message === "success") {
        toast.success("Post Deleted Successfully");
        setTimeout(() => window.location.reload(), 800);
      }
      refetch()
    } catch {
      toast.error("Failed to delete post");
    } finally {
      setIsDeleting(false);
      setOpen(false);
    }
  }

  async function handleUpdatePost(values) {
    setIsUpdating(true);
    try {
      const formData = new FormData();
      formData.append("body", values.body);

      if (fileInput.current.files[0]) {
        formData.append("image", fileInput.current.files[0]);
      }

      const { data } = await axios.put(
        `https://linked-posts.routemisr.com/posts/${postId}`,
        formData,
        {
          headers: {
            token: localStorage.getItem("token"),
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (data.message === "success") {
        toast.success("Post Updated Successfully");
        setShowModal(false);
        reset();
        setTimeout(() => window.location.reload(), 800);
      }
      refetch()
    } catch {
      toast.error("Failed to update post");
    } finally {
      setIsUpdating(false);
    }
  }

  useEffect(() => {
    if (showModal) {
      reset({ body: postBody });
    }
  }, [showModal, postBody, reset]);

  return (
    <div className="relative inline-block">
      <button
        onClick={() => setOpen(!open)}
        className="p-2 rounded-full hover:bg-gray-100 text-gray-600"
      >
        ⋮
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)}></div>

          <div className="absolute right-0 mt-2 w-44 bg-white border rounded-xl shadow-xl z-20 py-2">
            <button
              type="button"
              onClick={() => {
                setShowModal(true);
                setOpen(false);
              }}
              className="w-full text-left px-4 py-2 hover:bg-blue-50"
            >
              Edit
            </button>

            <button
              type="button"
              onClick={handleDeletePost}
              disabled={isDeleting}
              className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600 disabled:opacity-50"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        </>
      )}

      {showModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden">
            <form onSubmit={handleSubmit(handleUpdatePost)}>
              <div className="flex justify-between items-center p-5 border-b">
                <h3 className="text-xl font-bold">Edit Post</h3>
                <button type="button" onClick={() => setShowModal(false)}>
                  <i class="fa-regular fa-x"></i>
                </button>
              </div>

              <div className="p-6">
                <textarea
                  {...register("body")}
                  rows="4"
                  placeholder="Update your post..."
                  className="w-full p-4 border rounded-xl mb-4"
                />

                {postImage && !fileInput.current?.files[0] && (
                  <img
                    src={postImage}
                    alt="Post"
                    className="w-full max-h-64 object-cover rounded-xl mb-4"
                  />
                )}

                <input type="file" ref={fileInput} className="w-full" />
              </div>

              <div className="flex justify-end gap-3 p-5 bg-gray-50 border-t">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-6 py-2.5 text-gray-600"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isUpdating}
                  className="px-6 py-2.5 bg-blue-600 text-white rounded-xl disabled:opacity-50"
                >
                  {isUpdating ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

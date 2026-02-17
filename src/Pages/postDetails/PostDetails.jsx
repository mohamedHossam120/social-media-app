import axios from 'axios';
import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'

export default function PostDetails() {

    const { id } = useParams();

    async function getPostDetails() {
        try {
            const { data } = await axios.get(
                `https://linked-posts.routemisr.com/posts/${id}`,
                {
                    headers: {
                        token: localStorage.getItem("token")
                    }
                }
            );

            if (data.message === "success") {
                return data.post; 
            }

        } catch (error) {
            console.log(error);
        }
    }

    let { data: postDetails, isLoading } = useQuery({
        queryKey: ["getPostDetails", id], 
        queryFn: getPostDetails,
        enabled: !!id
    });

    if (isLoading || !postDetails) {
        return <div className="text-center mt-10">Loading...</div>
    }

    return (
        <div className="container mx-auto p-4">

            <div className="p-5 border rounded-xl shadow-md bg-white">

                <div className="flex items-center mb-4">
                    <img
                        src={postDetails.user?.photo}
                        className="w-12 h-12 rounded-full"
                        alt={postDetails.user?.name}
                    />
                    <div className="ml-3">
                        <h4 className="font-bold">
                            {postDetails.user?.name}
                        </h4>
                        <span className="text-xs text-gray-500">
                            {new Date(postDetails.createdAt).toLocaleDateString()}
                            {new Date(postDetails.createdAt).toLocaleTimeString()}
                        </span>
                    </div>
                </div>

                {postDetails.body && (
                    <p className="mb-4">{postDetails.body}</p>
                )}

                {postDetails.image && (
                    <img
                        src={postDetails.image}
                        className="w-full rounded-lg mb-4"
                        alt="Post"
                    />
                )}

                <div>
                    <h5 className="font-semibold mb-3">
                        Comments ({postDetails.comments?.length || 0})
                    </h5>

                    {postDetails.comments?.map(comment => (
                        <div key={comment._id} className="flex gap-2 mb-3">
                            <img
                                src={comment.commentCreator?.photo || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
                                className="w-8 h-8 rounded-full"
                                alt="commenter"
                                onError={(e) => {
                                    e.target.src = "https://cdn-icons-png.flaticon.com/512/149/149071.png";
                                }}
                            />
                            <div>
                                <span className="font-bold text-sm">
                                    {comment.commentCreator?.name}
                                </span>
                                <p className="text-sm">
                                    {comment.content}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>

        </div>
    )
}

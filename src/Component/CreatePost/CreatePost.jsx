import React, { useState, useContext, useRef } from 'react'
import { UserContext } from '../../Context/UserContext'
import { useForm } from 'react-hook-form';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function CreatePost() {

    const { user } = useContext(UserContext);
    let { handleSubmit, register } = useForm();
  async  function handleCreatePost(obj) {
        let formdata=new FormData()
        formdata.append("body",obj.body)
        formdata.append("image",fileInput.current.files[0])
       let {data}=  await axios.post(`https://linked-posts.routemisr.com/posts`,formdata,{
            headers:{
                token:localStorage.getItem("token")
            }
        })
        console.log(data);
        if(data.message=='success'){
            toast.success("created Post")
            setTimeout(()=>{
            window.location.reload()
            },500)
        }
    }
    const [body, setBody] = useState("")
    let fileInput=useRef()
    return (
        <form onSubmit={handleSubmit(handleCreatePost)}>
            <div className="mb-5 p-4 border rounded-lg shadow-sm bg-white">

                <h2 className="text-lg font-semibold mb-4">
                    Post Something
                </h2>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">

                    <img
                        className="w-10 h-10 rounded-full"
                        src={user?.photo}
                        alt="User Avatar"
                    />

                    <div className="flex flex-1 flex-col sm:flex-row gap-3 w-full">

                        <input
                            type="text"
                            placeholder="What's on your mind?"
                            {...register("body")}
                            onChange={(e) => setBody(e.target.value)}
                            className="flex-1 h-12 px-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        <button
                            disabled={!body.trim()}
                            className="h-12 px-6 bg-blue-600 text-white rounded-lg transition
                       enabled:hover:bg-blue-700
                       disabled:bg-gray-400 disabled:cursor-not-allowed"
                        >
                            Post
                        </button>

                        <label className="h-12 w-12 flex items-center justify-center 
                            border rounded-lg cursor-pointer
                            hover:bg-gray-100 transition">
                            <i className="fa-solid fa-upload text-gray-600"></i>
                            <input ref={fileInput} type="file" className="hidden" />
                        </label>

                    </div>
                </div>

            </div>
        </form>
    )
}

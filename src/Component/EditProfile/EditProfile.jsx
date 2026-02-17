import axios from 'axios'
import React,{ useContext } from 'react'
import { useForm } from 'react-hook-form'
import { UserContext } from '../../Context/UserContext';
import toast from 'react-hot-toast';

export default function EditProfile() {
  let {getUserData}=useContext(UserContext);
  const { register, handleSubmit } = useForm()

  async function UploadImageProfile(formData) {
    try {
      const dataToSend = new FormData()
      dataToSend.append("photo", formData.photo[0])

      const {data} = await axios.put(
        "https://linked-posts.routemisr.com/users/upload-photo",
        dataToSend,
        {
          headers: {
            token: localStorage.getItem("token"),
          }
        }
      )

      if(data.message=="success"){
            getUserData()
            toast.success("upload Image success");
      }
      console.log(data)

    } catch (error) {
      console.log(error.response?.data || error.message)
    }
  }

  return (
    <>
      <div className='mb-4 text-lg font-semibold'>
        Edit Your Profile
      </div>

      <form onSubmit={handleSubmit(UploadImageProfile)}>

        <div className="flex items-center justify-center w-full">
          <label
            htmlFor="dropzone-file"
            className="flex flex-col items-center justify-center w-full h-64 
                       border border-dashed rounded-lg cursor-pointer 
                       bg-gray-100 hover:bg-gray-200 transition"
          >
            <div className="flex flex-col items-center justify-center pt-5 pb-6">

              <svg
                className="w-8 h-8 mb-4 text-gray-500"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 17h3a3 3 0 0 0 0-6h-.025a5.5 5.5 0 0 0-10.793-.979A4 4 0 1 0 7 17h2m3 2v-9m0 0-2 2m2-2 2 2"
                />
              </svg>

              <p className="mb-2 text-sm font-semibold">
                Click to upload
              </p>

              <p className="text-xs text-gray-500">
                PNG, JPG, GIF
              </p>

            </div>

            <input
              {...register("photo")}
              id="dropzone-file"
              type="file"
              className="hidden"
            />
          </label>
        </div>

        <button
          type="submit"
          className="cursor-pointer mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Save Changes
        </button>

      </form>
    </>
  )
}

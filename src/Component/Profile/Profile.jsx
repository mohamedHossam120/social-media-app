import axios from "axios";
import React from "react";
import { useQuery } from "@tanstack/react-query";

export default function Profile() {

  async function getProfileData() {
    const { data } = await axios.get(
      "https://linked-posts.routemisr.com/users/profile-data",
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );

    return data.user;
  }

  const { data: user, isLoading, isError } = useQuery({
    queryKey: ["profileData"],
    queryFn: getProfileData,
  });

  if (isLoading) {
    return (
      <div className="text-center mt-10">
        <p>Loading profile...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center mt-10 text-red-500">
        <p>Failed to load profile</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-xl p-6">
      <div className="bg-white shadow-md rounded-2xl p-6 text-center">
        
        <img
          src={user?.photo}
          alt={user?.name}
          className="w-28 h-28 rounded-full mx-auto object-cover border mb-4"
        />

        <h2 className="text-xl font-bold mb-1">{user?.name}</h2>
        <p className="text-gray-500 mb-2">{user?.email}</p>

        {user?.bio && (
          <p className="text-gray-700 mt-3">{user.bio}</p>
        )}

      </div>
    </div>
  );
}

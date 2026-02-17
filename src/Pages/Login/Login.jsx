import axios from 'axios';
import React, { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from 'react-hot-toast';
import { UserContext } from '../../Context/UserContext';

const schema = z.object({
  email: z.string()
    .email("Invalid email address"),

  password: z.string()
    .min(8, "Password must be at least 8 characters"),
});

export default function Login() {

  const { getUserData } = useContext(UserContext);
  const nvg = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    mode: "onChange"
  });

  async function handleLogin(value) {
    try {
      const { data } = await axios.post(
        "https://linked-posts.routemisr.com/users/signin",
        value
      );

      if (data.message === "success") {
        localStorage.setItem("token", data.token);
        await getUserData();   
        toast.success("Login Success");
        nvg("/");
      }

    } catch (err) {
      const errorMsg = err.response?.data?.error || "Login failed";
      toast.error(errorMsg);
    }
  }

  return (
    <form onSubmit={handleSubmit(handleLogin)} className="w-3/4 mx-auto py-10">
      <h1 className="text-2xl font-bold mb-6">Login</h1>

      <div className="mb-5">
        <label className="block mb-1">Your email</label>
        <input
          type="email"
          {...register("email")}
          className="border w-full p-2 rounded"
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}
      </div>

      <div className="mb-5">
        <label className="block mb-1">Your password</label>
        <input
          type="password"
          {...register("password")}
          className="border w-full p-2 rounded"
        />
        {errors.password && (
          <p className="text-red-500 text-sm">{errors.password.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        Login Now
      </button>
    </form>
  );
}

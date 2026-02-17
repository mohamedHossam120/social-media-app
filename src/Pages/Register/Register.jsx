import axios from 'axios';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod"; 
import toast from 'react-hot-toast';
const schema = z.object({
  name: z.string().min(3, "Min 3 characters").max(20, "Max 20 characters"),
  email: z.string()
    .email("Invalid email address")
    .regex(/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/, "Invalid email format"),

  password: z.string()
    .min(8, "Password must be at least 8 characters")
    .regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, 
      "Password must include uppercase, lowercase, number and special character"),

  rePassword: z.string()
    .min(8, "Password must be at least 8 characters")
    .regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, 
      "Password must include uppercase, lowercase, number and special character"),

  dateOfBirth: z.coerce.date().refine((val) => {
    let nowData = new Date().getFullYear();
    let DateOfBirth = val.getFullYear();
    return (nowData - DateOfBirth) >= 18;
  }, "Your age must be above 18"),

  gender: z.enum(["male", "female"]),
}).refine((data) => data.password === data.rePassword, {
  message: "Passwords don't match",
  path: ["rePassword"], 
});

export default function Register() {
  const nvg = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    mode: "onChange" 
  });

  async function handleRegister(value) {
    try {
      let { data } = await axios.post("https://linked-posts.routemisr.com/users/signup", value);
      console.log("Success:", data);
      nvg("/login");
      toast.success("Account Created Successfully!");
      
    } catch (err) {
    const errorMsg = err.response?.data?.error || "An error occurred";          
    toast.error(errorMsg);
    console.log("Full Error Object:", err.response?.data); 
}
  }

  return (
    <form onSubmit={handleSubmit(handleRegister)} className="w-3/4 mx-auto py-10">
      <h1 className="text-2xl font-bold mb-6">Register</h1>


      <div className="mb-5">
        <label htmlFor="name">Your Name</label>
        <input type="text" {...register("name")} id="name" className="border w-full p-2" />
        {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
      </div>

      <div className="mb-5">
        <label htmlFor="email">Your email</label>
        <input type="email" {...register("email")} id="email" className="border w-full p-2" />
        {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
      </div>

      <div className="mb-5">
        <label htmlFor="password">Your password</label>
        <input type="password" {...register("password")} id="password" className="border w-full p-2" />
        {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
      </div>

      <div className="mb-5">
        <label htmlFor="rePassword">Confirm password</label>
        <input type="password" {...register("rePassword")} id="rePassword" className="border w-full p-2" />
        {errors.rePassword && <p className="text-red-500 text-sm">{errors.rePassword.message}</p>}
      </div>

      <div className="mb-5">
        <label htmlFor="dateOfBirth">Date Of Birth</label>
        <input type="date" {...register("dateOfBirth")} id="dateOfBirth" className="border w-full p-2" />
        {errors.dateOfBirth && <p className="text-red-500 text-sm">{errors.dateOfBirth.message}</p>}
      </div>

      <div className="mb-5">
        <label htmlFor="gender">Gender</label>
        <select {...register("gender")} id="gender" className="border w-full p-2">
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        {errors.gender && <p className="text-red-500 text-sm">{errors.gender.message}</p>}
      </div>
      <button type="submit" className="bg-blue-600 text-white cursor-pointer px-4 py-2 rounded font-bold">Register</button>
    </form>
  );
}
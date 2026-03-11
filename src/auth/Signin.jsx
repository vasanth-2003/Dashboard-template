import React, { useState } from "react";
import { Eye } from 'lucide-react';
import bannerimg from "../assets/banner.png";
import Button from "../components/layout/button";
import Input from "../components/layout/Input"
import { Link } from "react-router-dom";
import { ChevronRight } from 'lucide-react';
import * as yup from "yup"
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

const validationSchema  = yup.object().shape({
email: yup.string().email('Invalid email address').required('Email is required'),
password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required')
})

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm({
      resolver: yupResolver(validationSchema),
      mode: 'onBlur'
    });

  const onSubmitForm = (data)=>{
    console.log("triggrend")
    console.log(data)
  }
  console.log(errors)
  return (
      <div className="w-full lg:w-1/2 bg-white dark:bg-gray-900 p-6 sm:p-10 flex flex-col justify-center">
        <Link to = "/dashboard" >
        <h1 className="text-end cursor-pointer flex justify-end my-4 items-center text-gray-600 dark:text-gray-400">Drag me to Dashboard <span><ChevronRight/></span></h1>
        </Link>
        
        <div className="max-w-md w-full mx-auto test">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">Sign In!</h1>
          <p className="text-sm sm:text-base mb-6 text-gray-600 dark:text-gray-400">
            Enter your email and password to sign in!
          </p>

          <form onSubmit={handleSubmit(onSubmitForm)}>
            {/* Email */}
            <div className="mb-6">
              <Input
                filedLabel="Email"
                fieldType="text"
                placeholder="info@gmail.com"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div className="mb-5">
              <Input
                filedLabel="Password"
                fieldType="password"
                fieldPlaceholder="Enter your password"
                {...register("password")}
              />
              {errors.password && (
                <p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.password.message}</p>
              )}
            </div>

            <div className="mb-6 flex items-center justify-between">
            <label className="flex cursor-pointer items-center">
              <input
                type="checkbox"
                className="h-[18px] w-[18px] cursor-pointer rounded border-[#cbd5e1] dark:border-gray-600 text-[#4d64ff] focus:ring-[#4d64ff]"
              />

              <span className="ml-2.5 text-[15px] text-[#334155] dark:text-gray-300">
                Keep me logged in
              </span>
            </label>
            <a 
              href="#" 
              className="text-[15px] font-medium text-[#4d64ff] dark:text-blue-400 hover:text-[#3b52e0] dark:hover:text-blue-300 hover:underline"
            >
              Forgot password?
            </a>
          </div>

            {/* Button */}
            <Button type="submit" >
              Sign In
            </Button>

            {/* Footer */}
            <div className="mt-6 text-sm text-gray-600 dark:text-gray-400">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
              >
                Sign Up
              </Link>
            </div>

          </form>
        </div>
      </div> 
      
   
  );
};

export default Login;
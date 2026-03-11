import React from "react";
import Button from "../components/layout/button";
import Input from "../components/layout/Input";
import { Link } from "react-router-dom";
import * as Yup from 'yup';
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup"; 
import { ChevronRight } from 'lucide-react';

const validationSchema = Yup.object().shape({
   firstName: Yup.string().min(2, 'First name must be at least 2 characters').required('First name is required'),
   lastName: Yup.string().min(2, 'Last name must be at least 2 characters').required('Last name is required'),
   email: Yup.string().email('Invalid email address').required('Email is required'),
   password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
   terms: Yup.boolean().oneOf([true], 'You must agree to the terms and conditions'),
});

const Register = () => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(validationSchema),
    mode: 'onBlur'
  });

  const onSubmit = (data) => {
    console.log('Form Data:', data);
    // Add your registration logic here
  };
  return (
      <div className="w-full lg:w-1/2 bg-white dark:bg-gray-900 p-6 sm:p-10 flex flex-col justify-center min-h-screen h-screen ">
        <Link to = "/dashboard" >
        <h1 className="text-end cursor-pointer flex justify-end my-4 items-center text-gray-600 dark:text-gray-400">Drag me to Dashboard <span><ChevronRight/></span></h1>
        </Link>
        <div className="max-w-md w-full mx-auto">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">Sign Up!</h1>
          <p className="text-sm sm:text-base mb-6 text-gray-600 dark:text-gray-400">
            Enter your email and password to sign up!
          </p>

          <form onSubmit={handleSubmit(onSubmit)}>
            
            {/* Name fields */}
            <div className="mb-6 flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <Input
                  filedLabel="First Name"
                  fieldType="text"
                  placeholder="Enter your first name"
                  {...register('firstName')}
                />
                {errors.firstName && (
                  <p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.firstName.message}</p>
                )}
              </div>
              <div className="flex-1">
                <Input
                  filedLabel="Last Name"
                  fieldType="text"
                  placeholder="Enter your last name"
                  {...register('lastName')}
                />
                {errors.lastName && (
                  <p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.lastName.message}</p>
                )}
              </div>
            </div>

            {/* Email */}
            <div className="mb-6">
              <Input
                filedLabel="Email"
                fieldType="email"
                placeholder="info@gmail.com"
                {...register('email')}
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
                {...register('password')}
              />
              {errors.password && (
                <p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.password.message}</p>
              )}
            </div>

            {/* Terms */}
            <label className="mb-6 flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                {...register('terms')}
                className="h-5 w-5 mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-600"
              />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                By creating an account you agree to the Terms and Conditions and
                Privacy Policy.
              </span>
            </label>
            {errors.terms && (
              <p className="text-red-500 dark:text-red-400 text-sm mb-4">{errors.terms.message}</p>
            )}

            {/* Button */}
            <Button type="submit" className="w-full cursor-pointer">
              Sign Up
            </Button>

            {/* Footer */}
            <div className="mt-6 text-sm text-gray-600 dark:text-gray-400">
              Already have an account?{" "}
              <Link
                to="/"
                className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
              >
                Sign In
              </Link>
            </div>

          </form>
        </div>
      </div>    
  );
};

export default Register;
"use client";

import { authClient } from "@/lib/auth-client";
import {
  RegisterSchema,
  RegisterType,
} from "@/lib/zod-schemas/register-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import React from "react";
import { useForm } from "react-hook-form";

const RegisterForm = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { isLoading, errors },
  } = useForm<RegisterType>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
    resolver: zodResolver(RegisterSchema),
  });

  const registerSubmit = async (data: RegisterType) => {
    const {
      success,
      data: fields,
      error,
    } = await RegisterSchema.safeParseAsync(data);

    authClient.signUp.email({
      ...data,
      callbackURL: "/profile",
      fetchOptions: {
        onSuccess: (ctx) => {
          alert(JSON.stringify(ctx, null, 2));
          router.refresh();
          return router.push("/profile");
        },
      },
    });
  };

  return (
    <React.Fragment>
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow">
        <h1 className="mb-4 text-2xl font-bold text-center">Register Form</h1>

        {/* Email + Password */}
        <form className="space-y-4" onSubmit={handleSubmit(registerSubmit)}>
          {errors?.name && (
            <p className="text-red-500 capitalize">{errors?.name?.message}</p>
          )}
          <input
            type="text"
            placeholder="Name"
            className="w-full rounded-lg border p-2"
            {...register("name")}
          />

          {errors?.email && (
            <p className="text-red-500 capitalize">{errors?.email?.message}</p>
          )}
          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-lg border p-2"
            {...register("email")}
          />

          {errors?.password && (
            <p className="text-red-500 capitalize">
              {errors?.password?.message}
            </p>
          )}
          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-lg border p-2"
            {...register("password")}
          />
          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 p-2 text-white hover:bg-blue-700"
          >
            Sign Up
          </button>
        </form>

        <div className="my-4 text-center text-gray-500">OR</div>

        {/* Social logins */}
        <button
          //   onClick={() => signIn("github", { callbackUrl: "/" })}
          className="mb-2 w-full rounded-lg bg-gray-800 p-2 text-white hover:bg-gray-900"
        >
          Continue with GitHub
        </button>
        <button
          //   onClick={() => signIn("google", { callbackUrl: "/" })}
          className="w-full rounded-lg bg-red-500 p-2 text-white hover:bg-red-600"
        >
          Continue with Google
        </button>
      </div>
    </React.Fragment>
  );
};

export default RegisterForm;

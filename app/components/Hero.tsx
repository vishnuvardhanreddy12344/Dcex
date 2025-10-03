"use client";
import { signIn } from "next-auth/react";
import { SecondaryButton } from "./Button";

export const Hero = () => {
  return (
    <div>
      <div className="text-4xl font-bold flex justify-center py-4">
        <span>The Indian crypto</span>
        <span className="text-blue-500 pl-4">revolution</span>
      </div>

      <div className="text-xl text-gray-500 flex justify-center py-4 text-center">
        Create a frictionless wallet from India with just a Google account, convert your INR into crypto
      </div>

      <div className="flex justify-center">
        <SecondaryButton onClick={() => signIn("google")}>
          Sign in with Google
        </SecondaryButton>
      </div>
    </div>
  );
};

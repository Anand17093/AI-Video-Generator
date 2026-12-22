"use client";

import React from "react";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { auth } from "../configs/firebaseConfig";

// ✅ Create the provider once
const provider = new GoogleAuthProvider();

export default function Authentication({ children }) {
  const router = useRouter();
  const onSignInClick = async () => {
    try {
      await signInWithPopup(auth, provider);
      router.push("/dashboard");
    } catch (error) {
      console.error("Login Error:", error);
      if (error.code !== "auth/popup-closed-by-user") {
        toast.error("Google sign-in failed. Please try again.");
      }
    }
  };

  return <div onClick={onSignInClick}>{children}</div>;
}

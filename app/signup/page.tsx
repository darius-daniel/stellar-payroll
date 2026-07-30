"use client";

import AuthBanner from "@/components/auth-banner";
import AuthHeader from "@/components/auth-header";
import { SignupForm } from "@/components/signup-form";

export default function SignupPage() {
  return (
    <div className="grid max-h-screen min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <AuthHeader />
        <div className="flex flex-1 items-center justify-center overflow-auto">
          <div className="w-full max-w-xs">
            <SignupForm />
          </div>
        </div>
      </div>

      <AuthBanner />
    </div>
  );
}

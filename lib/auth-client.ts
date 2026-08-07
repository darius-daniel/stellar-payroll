import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  sessionOptions: { refetchOnWindowFocus: true, refetchWhenOffline: true },
});

const socialOptions = {
  callbackURL: "/dashboard",
  errorCallbackURL: "/error",
  newUserCallbackURL: "/dashboard/onboarding",
};

export const handleAuthWithGitHub = async () => {
  await authClient.signIn.social({
    ...socialOptions,
    provider: "github",
  });
};

export const handleAuthWithGoogle = async () => {
  await authClient.signIn.social({
    ...socialOptions,
    provider: "google",
  });
};

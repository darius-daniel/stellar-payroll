import "server-only";

import { authClient } from "./auth-client";
import { redirect } from "next/navigation";
import { cache } from "react";

export const verifySession = cache(async () => {
  const session = await authClient.getSession();

  if (
    !session ||
    !session.data?.session ||
    new Date(session.data.session.expiresAt) < new Date()
  ) {
    redirect("/login");
  }

  return { isAuth: true, userId: session.data.user.id };
});

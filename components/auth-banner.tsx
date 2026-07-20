import Link from "next/link";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

export default function AuthBanner() {
  return (
    <div className="relative hidden bg-muted lg:block">
      <Tooltip>
        <TooltipTrigger>
          <img
            src="/assets/images/auth-banner.jpg"
            alt="Image"
            className="absolute inset-0 h-full w-full object-cover #dark:brightness-[0.2] #dark:grayscale"
          />
        </TooltipTrigger>
        <TooltipContent>
          <p>
            Photo by{" "}
            <Link href="https://unsplash.com/@microsoftcopilot?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">
              Microsoft Copilot
            </Link>{" "}
            on{" "}
            <Link href="https://unsplash.com/photos/woman-working-on-laptop-on-bed-with-snacks-and-books-71ig274jGpw?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText">
              Unsplash
            </Link>
          </p>
        </TooltipContent>
      </Tooltip>
    </div>
  );
}

"use client";

import {useSearchParams} from "next/navigation";
import SectionContainer from "@/components/SectionContainer";

const AuthErrorPage = () => {
  const searchParams = useSearchParams();
  const error = searchParams.get("error");

  let message = "An unknown error occurred.";

  switch (error) {
    case "OAuthAccountNotLinked":
      message = "This account is linked with a different sign-in method.";
      break;
    case "Callback":
      message = "Something went wrong during sign in. Please try again.";
      break;
    case "AccessDenied":
      message = "Access denied.";
      break;
    case "Configuration":
      message = "There is a problem with the server configuration.";
      break;
  }

  return (
    <div className='page-top-section-sm'>
      <SectionContainer>
        <h1>Authentication Error</h1>
        <p>{message}</p>
      </SectionContainer>
    </div>
  );
};

export default AuthErrorPage;

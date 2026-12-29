"use client";

import {useSearchParams} from "next/navigation";
import SectionContainer from "@/components/SectionContainer";
import {useTranslation} from "react-i18next";

const AuthErrorPage = () => {
  const {t} = useTranslation();
  const searchParams = useSearchParams();
  const error = searchParams.get("error");

  let message = t("auth.errorPage.unknownError");

  switch (error) {
    case "OAuthAccountNotLinked":
      message = t("auth.errorPage.oauthAccountNotLinked");
      break;
    case "Callback":
      message = t("auth.errorPage.callback");
      break;
    case "AccessDenied":
      message = t("auth.errorPage.accessDenied");
      break;
    case "Configuration":
      message = t("auth.errorPage.configuration");
      break;
  }

  return (
    <div className='page-top-section-sm'>
      <SectionContainer>
        <h1 suppressHydrationWarning>{t("auth.errorPage.title")}</h1>
        <p suppressHydrationWarning>{message}</p>
      </SectionContainer>
    </div>
  );
};

export default AuthErrorPage;

import {ReactNode} from "react";

interface AuthPageContentContainerProps {
  children: ReactNode
}

interface AuthPageContentContainerHeaderProps {
  title: string
  subtitle?: string
}

interface AuthPageContentContainerBodyProps {
  children: ReactNode
}

export const AuthPageContentContainer = ({children}: AuthPageContentContainerProps) => {
  return (
    <div className='max-w-md mx-auto pb-16 px-4 md:px-0'>
      <header
        className="bg-[url('/images/auth/auth-page-header-background-img.png')] bg-cover bg-no-repeat bg-bottom h-[340px] md:h-[370px] lg:h-[340px]">
      </header>
      <main>
        {children}
      </main>
    </div>
  );
};

AuthPageContentContainer.Header = function AuthPageContentContainerHeader({title, subtitle}: AuthPageContentContainerHeaderProps) {
  return (
    <div className="mb-8 max-w-[400px] mx-auto">
      <h4 className="text-2xl font-medium text-center -mt-36 md:-mt-44 mb-2">{title}</h4>
      {subtitle && <p className="text-center text-natural-600">{subtitle}</p>}
    </div>
  );
};

AuthPageContentContainer.Body = function AuthPageContentContainerBody({children}: AuthPageContentContainerBodyProps) {
  return (
    <main>
      {children}
    </main>
  );
};
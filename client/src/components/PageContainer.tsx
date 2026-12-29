import {PropsWithChildren} from "react";

const SectionContainer = ({children}: PropsWithChildren) => {
  return (
    <div className="px-4">
      <div className="container max-w-screen-xl mx-auto page-top-section-sm py-16">
        {children}
      </div>
    </div>
  );
};

export default SectionContainer;
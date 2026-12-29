import Image from "next/image";
import React from 'react';

const NotFoundPage = () => {
  return (
    <section className="px-4">
      <div className="container max-w-screen-xl mx-auto py-16 xl:py-24">
        <div className="w-full flex justify-center items-center">
          <Image
            src={`/images/not-found.png`}
            alt="coming soon Image"
            width={1000}
            height={1000}
            className='w-full sm:w-3/5 object-contain'
          />
        </div>
      </div>
    </section>
  );
};

export default NotFoundPage;
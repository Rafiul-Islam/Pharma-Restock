"use client";

import {signIn} from "next-auth/react";
import Image from "next/image";

const SocialLoginForm = () => {
  return (
    <div className='my-3 space-y-3'>
      <button
        type='button'
        onClick={() => signIn("google")}
        className='auth-social-button'
      >
        <Image
          src="/images/auth/google-logo.png"
          width={20}
          height={20}
          alt="Google Logo"
        />
        <div className='mt-[3px]'>
          <span>Continue with Google</span>
        </div>
      </button>
      <button
        type='button'
        onClick={() => signIn("facebook")}
        className=' auth-social-button'
      >
        <Image
          src="/images/auth/facebook-logo.png"
          width={20}
          height={20}
          alt="Google Logo"
        />
        <div className='mt-[3px]'>
          <span>Continue with Facebook</span>
        </div>
      </button>
    </div>
  );
};

export default SocialLoginForm;
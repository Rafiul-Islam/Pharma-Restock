import React from 'react';

const Loader = () => {
    return (
        <div className='fixed h-screen w-screen z-50 inset-0 flex items-center justify-center bg-black bg-opacity-25 pointer-events-none'>
            <span className="loading loading-bars loading-xl"></span>
        </div>
    );
};

export default Loader;
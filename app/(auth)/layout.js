import React from 'react'

const AuthLayout = ({ children }) => {
  return (
    <div className="flex justify-center pb-12 pt-19 -mt-[2px]">
      {children}
    </div>
  );
};

export default AuthLayout;
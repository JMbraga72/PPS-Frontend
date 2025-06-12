import React from "react";

const PageLayout = (props: any): React.ReactElement => {
  return (
    <div className="mx-8 flex h-[100vh] flex-grow flex-col dark:border-neutral-600 dark:bg-neutral-900 md:h-[100vh] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#d0d0d0] [&::-webkit-scrollbar-thumb]:hover:bg-[#acabab] dark:[&::-webkit-scrollbar-thumb]:bg-[#414141] dark:[&::-webkit-scrollbar-thumb]:hover:bg-[#2a2a2a] [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-[#d0d0d0]/20 dark:[&::-webkit-scrollbar-track]:bg-[#414141]/20 [&::-webkit-scrollbar]:w-2">
      {props.children}
    </div>
  );
};

export default PageLayout;

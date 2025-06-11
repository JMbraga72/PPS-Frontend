import React from "react";

const PageLayout = (props: any): React.ReactElement => {
  return (
    <div
      className="flex-grow h-[100vh] md:h-[100vh] p-4 flex flex-col items-center justify-center border-2
					bg-neutral-100 dark:bg-neutral-900 border-neutral-400 dark:border-neutral-600
					[&::-webkit-scrollbar]:w-2
					[&::-webkit-scrollbar-track]:rounded-full
					[&::-webkit-scrollbar-track]:bg-[#d0d0d0]/20
					dark:[&::-webkit-scrollbar-track]:bg-[#414141]/20
					[&::-webkit-scrollbar-thumb]:rounded-full
					[&::-webkit-scrollbar-thumb]:bg-[#d0d0d0]
					dark:[&::-webkit-scrollbar-thumb]:bg-[#414141]
					[&::-webkit-scrollbar-thumb]:hover:bg-[#acabab]
					dark:[&::-webkit-scrollbar-thumb]:hover:bg-[#2a2a2a]"
    >
      {props.children}
    </div>
  );
};

export default PageLayout;

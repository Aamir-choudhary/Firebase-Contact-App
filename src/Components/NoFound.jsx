import React from "react";

function NoFound() {
  return (
    <div className="flex h-screen justify-center pt-50">
      <div className="flex gap-3">
        <img className="h-[72px]" src="src\assets\images\logo.png" alt="" />
        <div className="flex h-[72px] w-[250px] items-center">
          <h1 className="text-[28px] font-semibold text-white">
            No Contact Found
          </h1>
        </div>
      </div>
    </div>
  );
}

export default NoFound;

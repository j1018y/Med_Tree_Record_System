import React from "react";
import { FaFacebook, FaYoutube } from "react-icons/fa";

const FindUs = () => {
  return (
    <div>
      <h1 className="font-bold mb-5 text-[1.1rem]">關注我們</h1>
      <div className="join join-vertical w-full">
        <a
          href="https://www.facebook.com/BoyoSWF/?locale=zh_TW"
          target="_blank"
          rel="noopener noreferrer"
          className="btn join-item bg-base-100 justify-center text-[1rem]"
        >
          <FaFacebook className="mr-2 text-[1rem]" />
          Facebook
        </a>

        <a
          href="https://youtu.be/XrunhSt0w8A?si=wXcqh4TEAhrdrCvT"
          target="_blank"
          rel="noopener noreferrer"
          className="btn join-item bg-base-100 justify-center text-[1rem]"
        >
          <FaYoutube className="mr-2 text-[1rem]" />
          Youtube
        </a>
      </div>
    </div>
  );
};

export default FindUs;

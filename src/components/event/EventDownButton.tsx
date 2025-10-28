"use client";

import Image from "next/image";
import React from "react";

const EventDownButton = () => {
  return (
    <React.Fragment>
      <button
        type="button"
        className="mx-auto mt-7 border border-red-500 rounded-lg  p-3 "
      >
        <a href="#" className="flex justify-between gap-5">
          Event Explore
          <Image
            src={"/icons/arrow-down.svg"}
            width={20}
            height={20}
            alt="down-arrow"
          />
        </a>
      </button>
    </React.Fragment>
  );
};

export default EventDownButton;

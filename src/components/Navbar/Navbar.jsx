import React from "react";
import { IoIosNotificationsOutline } from "react-icons/io";
const Navbar = () => {
  return (
    <div className="mx-[100px]">
      <div className="navbar  ">
        <div className="flex-1">
          <div className="flex gap-[400px]">
            <div>
              <a className=" text-xl">
                <span className="text-[#003EA4] font-bold">Auction</span>
                <span className="text-[#FFD337] font-bold">Gallery</span>
              </a>
            </div>
            <div className="flex gap-[75px]">
              <p className="text-black">Home</p>
              <p className="text-black">Auctions</p>
              <p className="text-black">Categories</p>
              <p className="text-black">How to works</p>
            </div>
          </div>
        </div>
        <div className="flex-none">
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle"
            >
              <div className="indicator">
                <IoIosNotificationsOutline size={25} />
              </div>
            </div>
            <div
              tabIndex={0}
              className="card card-compact dropdown-content bg-base-100 z-1 mt-3 w-52 shadow"
            ></div>
          </div>
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full">
                <img
                  alt="Tailwind CSS Navbar component"
                  src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;

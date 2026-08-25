import React from "react";

const Footer = () => {
  return (
    <div className="text-center h-[250px] my-[100px]">
      <div>
        <h3 className="W-[241px] h-[32px] font-bold text-3xl">
          <span className="text-[#003EA4]">Auction</span>
          <span className="text-[#FFD337]">Gallery</span>
        </h3>
      </div>
      <br />
      <div className="flex gap-[20px] mx-[975px]">
        <p className="text-black text-xl">Bid.</p>
        <p className="text-black text-xl ">Win.</p>
        <p className="text-black text-xl">Own.</p>
      </div>
      <br />
      <div className="flex gap-[50px] justify-center">
        <p className="text-black">Home</p>
        <p className="text-black">Auctions</p>
        <p className="text-black">Categories</p>
        <p className="text-black">How to works</p>
      </div>
      <br />
      <p className="text-black">© 2025 AuctionHub. All rights reserved.</p>
    </div>
  );
};

export default Footer;

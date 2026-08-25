import React from "react";

const Header = () => {
  return (
    <div>
      <div className=" bg-[url('assets/Banner-min.jpg')] bg-cover bg-center h-[730px]">
        <div className="mx-[100px] py-[250px]">
          <h1 className="text-5xl font-semibold">
            Bid on Unique Items from
            <br /> Around the World
          </h1>
          <br />
          <p className="text-gray-300 text-xl">
            Discover rare collectibles, luxury goods, and vintage <br />{" "}
            treasures in our curated auctions
          </p>
          <br />
          <button className="w-[180px] h-[45px] font-bold text-black bg-white rounded-3xl">
            Explore Auctions
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;

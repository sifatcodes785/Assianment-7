import React from "react";
import { GiSelfLove } from "react-icons/gi";
const Product = ({ product, handleMark }) => {
  return (
    <div>
      <div className="card bg-base-100 w-96 shadow-sm bg-white">
        <figure>
          <img src="assets/Bid1-min.png" alt="Shoes" />
        </figure>
        <div className="card-body">
          <h2 className="card-title text-black">{product.title}</h2>
          <p className="text-gray-500">{product.timeLeft}</p>

          <div className=" ">
            <div className="flex gap-[5px]">
              <h1 className="text-black text-2xl font-bold">
                {product.currentBid}
              </h1>
              <h1 className="text-black text-2xl font-bold">
                {product.currency}
              </h1>
            </div>
            <div className="card-actions justify-end ">
              <button onClick={() => handleMark(product)}>
                <GiSelfLove color="black" size={25} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;

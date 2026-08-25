import { useEffect, useState } from "react";
import Product from "../Product/Product";

const Products = ({ handleMark }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("Products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div>
      <div className="grid grid-cols-2 gap-[20px]">
        {products.map((product) => (
          <Product product={product} handleMark={handleMark}></Product>
        ))}
      </div>
    </div>
  );
};

export default Products;

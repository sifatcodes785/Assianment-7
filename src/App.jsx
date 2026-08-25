import { useState } from "react";
import "./App.css";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Navbar from "./components/Navbar/Navbar";
import Products from "./components/Products/Products";
import { GiSelfLove } from "react-icons/gi";
function App() {
  const [marked, setMarked] = useState([]);

  const handleMark = (product) => {
    // console.log(product);
    setMarked([...marked, product]);
  };

  return (
    <>
      <div className="bg-white">
        <Navbar></Navbar>
        <Header></Header>

        <br />
        <br />
        <br />
        <br />
        <br />
        <div className="mx-[200px] ">
          <div>
            <h1 className="text-4xl text-[#413838] font-bold">
              Active Auctions
            </h1>
          </div>

          <div>
            <p className="text-[#413838] text-2xl">
              Discover and bid on extraordinary items
            </p>
          </div>
        </div>
        <br />

        <div className="main-container flex gap-[200px] mx-[150px]">
          <div className="left-container w-[1000px]">
            <Products handleMark={handleMark}></Products>
          </div>
          <div className="right-container  rounded-2xl border border-blue-200 bg-white shadow-sm w-[496px] h-[325px] ">
            {/* Header */}
            <div className="flex items-center gap-2 px-6 py-5 border-b">
              <GiSelfLove size={40} color="black "onClick={color} />

              <h2 className="text-3xl font-bold text-[#413838]">
                Favorite Items
              </h2>
            </div>

            {/* Body */}
            <div className="px-6 py-10 text-center border-b">
              <h3 className="text-xl font-semibold text-black mb-2">
                {marked.map((bookmarked) => (
                  <p className="bg-gray-300 shadow-2xl rounded-xl p-3 m-2">
                    {bookmarked.title}
                  </p>
                ))}
              </h3>
              <p className="text-gray-500">
                Click the heart icon on any item <br />
                to add it to your favorites
              </p>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-6 py-5 ">
              <p className="text-xl text-black font-bold">Total bids Amount</p>
              <p className="text-xl font-semibold text-black font-bold">
                $0000
              </p>
            </div>
          </div>
        </div>

        <Footer></Footer>
      </div>
    </>
  );
}

export default App;

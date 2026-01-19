import React from "react";

const CoffeeProducts = () => {
  return (
    <div
      className="hero min-h-screen bg-fixed bg-cover bg-center"
      style={{
        backgroundImage: "url(https://i.ibb.co.com/Tqcgghrp/covercup.avif)",
      }}
    >
      <div className="hero-content justify-start w-full ">
        <div className="lg:max-w-1/2  p-8 h-full not-first text-center space-y-5 text-white ">
          <h2 className="text-2xl lg:text-5xl font-bold ">Coffee Products</h2>
          <div className="flex justify-center">
            <img src="https://corretto.qodeinteractive.com/wp-content/uploads/2018/04/title-separator.png" />
          </div>
          <p className="">
            A coffee product is any item made from roasted and ground coffee
            beans, ranging from whole beans to instant powders, pods, and
            ready-to-drink beverages, with popular forms including ground coffee
          </p>
          <button className="btn btn-neutral btn-outline px-10 border-white text-white">
            View More
          </button>
        </div>
      </div>
    </div>
  );
};

export default CoffeeProducts;

import React from "react";

const DeliciousOffer = () => {
  return (
    <div className="my-10">
      <div className=" text-center">
        <h2 className="text-4xl font-bold">Our Delicious Offer</h2>
        <div className="flex justify-center my-4">
          <img src="https://corretto.qodeinteractive.com/wp-content/uploads/2018/04/title-separator.png" />
        </div>
        <p className="max-w-2xl mx-auto">
          Arabica coffee is renowned for its high quality, pleasant acidity, and
          delicate sweetness, making it one of the most popular types of coffee
          beans.{" "}
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <div className="flex flex-col justify-center items-center space-y-2  py-10">
          <img src="https://i.ibb.co.com/7sBfqS8/icon1.png"></img>
          <h2 className="text-2xl">Coffee Type</h2>
          <p className="text-center">
            There are four different types of coffee beans, those being Robusta,
            Arabica, Liberica, and Excelsa
          </p>
        </div>

        <div className="flex flex-col justify-center items-center space-y-2  py-10">
          <img src="https://i.ibb.co.com/DDcYHmM5/beanicon2.png"></img>
          <h2 className="text-2xl">Different Beans</h2>
          <p className="text-center">
            Contains 16 of the Following Varieties: Large Lima Beans, Small
            White Beans, Great Northern Beans etc..
          </p>
        </div>

        <div className="flex flex-col justify-center items-center space-y-2 py-10">
          <img src="https://i.ibb.co.com/ynDYj67p/pesty.png"></img>
          <h2 className="text-2xl">Coffee & Pastry</h2>
          <p className="text-center">
            Coffee pairs exceptionally amplifies flavors while cleansing the
            palate and extending sensory enjoyment.{" "}
          </p>
        </div>

        <div className="flex flex-col justify-center items-center space-y-2  py-10">
          <img src="https://i.ibb.co.com/tS3cgfv/cup.png"></img>
          <h2 className="text-2xl">Coffee To Go</h2>
          <p className="text-center">
             Coffee Coffee is a
            beverage brewed from roasted, ground coffee beans.Coffee has a stimulating effect on
            humans
          </p>
        </div>
      </div>
    </div>
  );
};

export default DeliciousOffer;

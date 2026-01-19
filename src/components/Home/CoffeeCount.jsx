import React from "react";
import CountUp from "react-countup";

const CoffeeCount = () => {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <div className="flex flex-col justify-center items-center space-y-2  py-10">
         <h2 className="text-5xl font-bold">120 +</h2>
          <h2 className="text-2xl">Coffee Type</h2>
          <p className="text-center">
            There are four different types of coffee beans, those being Robusta,
            Arabica, Liberica, and Excelsa
          </p>
        </div>

        <div className="flex flex-col justify-center items-center space-y-2  py-10">
         <h2 className="text-5xl font-bold">255 +</h2>
          <h2 className="text-2xl">Different Beans</h2>
          <p className="text-center">
            Contains 16 of the Following Varieties: Large Lima Beans, Small
            White Beans, Great Northern Beans etc..
          </p>
        </div>

        <div className="flex flex-col justify-center items-center space-y-2 py-10">
        
        <h2 className="text-5xl font-bold">
 231 +
</h2>
          <h2 className="text-2xl">Coffee & Pastry</h2>
          <p className="text-center">
            Coffee pairs exceptionally amplifies flavors while cleansing the
            palate and extending sensory enjoyment.{" "}
          </p>
        </div>

        <div className="flex flex-col justify-center items-center space-y-2  py-10">
      <h2 className="text-5xl font-bold">240 +</h2>
          <h2 className="text-2xl">Coffee To Go</h2>
          <p className="text-center">
            Coffee Coffee is a beverage brewed from roasted, ground coffee
            beans.Coffee has a stimulating effect on humans
          </p>
        </div>
      </div>
    </div>
  );
};

export default CoffeeCount;

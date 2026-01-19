import React from "react";

const CoffeeBlogs = () => {
  return (
    <div className="my-10">
      <div className=" text-center">
        <h2 className="text-4xl font-bold">The Coffee Blogs</h2>
        <div className="flex justify-center my-4">
          <img src="https://corretto.qodeinteractive.com/wp-content/uploads/2018/04/title-separator.png" />
        </div>
        <p className="max-w-2xl mx-auto">
          The 80/20 rule for coffee states that 20% of the brewing variables
          contribute to 80% of the final flavour quality. Focus on water
          temperature and grind size because these primary factors dictate the
          success of your extraction process.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-10">
        <div className="space-y-2 ">
          <img
            className="lg:h-64 w-full"
            src="https://i.ibb.co.com/8ndWRWLQ/buzz.jpg"
          />
          <h1 className="text-2xl">Coffee Beans</h1>
          <p>
            There are four different types of coffee beans, those being Robusta,
            Arabica, Liberica, and Excelsa. However, the Arabica coffee bean is
            the most common{" "}
          </p>
          <p>
            <span className="font-bold">--Read More</span>
          </p>
        </div>
        <div className="space-y-2">
          <img
            className="lg:h-64 w-full"
            src="https://i.ibb.co.com/GvcvChdM/coffee-resorse.webp"
          />
          <h1 className="text-2xl">Coffee Resources</h1>
          <p>
            In a world of high finance, unprecedented technological change, and
            cyber billionaires, it is easy to forget that a major source of
            global{" "}
          </p>
          <p>
            <span className="font-bold">--Read More</span>
          </p>
        </div>
        <div className="space-y-2">
          <img
            className="lg:h-64 w-full"
            src="https://i.ibb.co.com/7dxFHjWf/stebbrack.jpg"
          />
          <h1 className="text-2xl">coffee starbucks</h1>
          <p>
            tarbucks is the world's largest coffeehouse chain, famous for its
            wide variety of handcrafted hot and cold coffee drinks
          </p>
          <p>
            <span className="font-bold">--Read More</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default CoffeeBlogs;

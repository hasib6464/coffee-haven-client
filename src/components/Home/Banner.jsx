// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

import "./styles.css";

// import required modules
import { Navigation } from "swiper/modules";

const Banner = () => {
  return (
    <div className="mt-16">
     
      <Swiper navigation={true} modules={[Navigation]} className="mySwiper">
        <SwiperSlide>
          <div
            className="hero min-h-screen"
            style={{
              backgroundImage:
                "url(https://i.ibb.co.com/spFZcVmc/bean.jpg)",
            }}
          >
            <div className="hero-overlay"></div>
            <div className="hero-content text-neutral-content text-center">
              <div className="max-w-3xl">
                <h1 className="mb-5 text-4xl lg:text-6xl font-bold">Espresso coffee</h1>
                <p className="mb-10">
                  Espresso is a concentrated, full-bodied coffee brewed by forcing hot water through finely-ground coffee beans under high pressure, resulting in a small shot topped with a layer of golden foam called crema. It is the base for many popular drinks like lattes and cappuccinos.
                </p>
              </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div
            className="hero min-h-screen"
            style={{
              backgroundImage:
                "url(https://i.ibb.co.com/7NQP6bFT/cupbean.jpg)",
            }}
          >
            <div className="hero-overlay"></div>
            <div className="hero-content text-neutral-content text-center">
              <div className="max-w-3xl">
                <h1 className="mb-5 text-4xl lg:text-6xl font-bold">Coffee beans</h1>
                <p className="mb-10">
               A coffee bean is a seed from the Coffea plant and the source for coffee. This fruit is often referred to as a coffee cherry, but unlike the cherry, which usually contains a single pit, it is a berry most commonly found having two seeds with their flat sides together.They are referred to as such because of their resemblance to true beans. 
                </p>
              </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div
            className="hero min-h-screen"
            style={{
              backgroundImage:
                "url(https://i.ibb.co.com/gMVfh7Xz/coffeemaker.jpg)",
            }}
          >
            <div className="hero-overlay"></div>
            <div className="hero-content text-neutral-content text-center">
              <div className="max-w-3xl">
                <h1 className="mb-5 text-4xl lg:text-6xl font-bold">Americano coffee</h1>
                <p className="mb-10">
                 An Americano (or Caffè Americano) is a simple espresso-based coffee drink made by adding hot water to one or two shots of espresso, resulting in a lighter, less intense brew that retains the espresso's flavor but with more volume.
                </p>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Banner;

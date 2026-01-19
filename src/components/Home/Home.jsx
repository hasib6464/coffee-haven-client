import React from 'react';
import Banner from './Banner';
import DeliciousOffer from './DeliciousOffer';
import CoffeeProducts from './CoffeeProducts';
import CoffeeCount from './CoffeeCount';
import CoffeeBlogs from './CoffeeBlogs';
import MenuCart from './MenuCart';


const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <DeliciousOffer></DeliciousOffer>
            <CoffeeProducts></CoffeeProducts>
            <CoffeeBlogs></CoffeeBlogs>
            <MenuCart></MenuCart>
            <CoffeeCount></CoffeeCount>
        </div>
    );
};

export default Home;
import React, { use } from "react";

  const initialData=fetch(`http://localhost:3000/menu`).then(res=>res.json())

const MenuCart = () => {

  const menuData=use(initialData);

  return (
    <div>
     <div className=" text-center">
        <h2 className="text-4xl font-bold">The Explore Menu</h2>
        <div className="flex justify-center my-4">
          <img src="https://corretto.qodeinteractive.com/wp-content/uploads/2018/04/title-separator.png" />
        </div>
        <p className="max-w-2xl mx-auto">
          Exploring a coffee menu means diving into a world of classics (Espresso, Latte, Cappuccino, Americano, Mocha) and venturing into specialties like flavored lattes for diverse tastes. 
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
        {
            menuData.map(menu=><>
            <div className="flex ">
                <img className="h-20 w-20 rounded-full" src={menu.photo}></img>
               <div className="flex justify-between   w-full px-6">
                 <div className="pt-1">
                    <h1 className="text-xl mb-2">{menu.name}</h1>
                    <p>{menu.details}</p>
                </div>
                <p>$ {menu.price}</p>
               </div>
            </div>
            
            </>)
        }
      </div>
    </div>
  );
};

export default MenuCart;

import React from "react";
import Swal from "sweetalert2";

const AddMenu = () => {
  const handleAddToMenu = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const allData = Object.fromEntries(formData.entries());
    console.log(allData);
    fetch(`http://localhost:3000/menu`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(allData),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          Swal.fire({
            position: "center",
            icon: "success",
            title: "The Coffee Menu Added Successfully",
            showConfirmButton: false,
            timer: 1500,
          });
        }
        e.target.reset()
        console.log(data, "data added");
      });
  };
  return (
    <div className="max-w-full mt-10">
      <div className=" text-center">
        <h2 className="text-4xl font-bold">Add To Menu</h2>
        <div className="flex justify-center my-4">
          <img src="https://corretto.qodeinteractive.com/wp-content/uploads/2018/04/title-separator.png" />
        </div>
      </div>
      <div>
        <form onSubmit={handleAddToMenu}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4  w-full">
            <fieldset className="fieldset bg-base-300 border-base-300 rounded-box w-xs border p-2">
              <label className="label">Name</label>
              <input
                type="text"
                className="input"
                name="name"
                placeholder="Coffee name"
              />
            </fieldset>
            <fieldset className="fieldset bg-base-300 border-base-300 rounded-box border p-4">
              <label className="label">Price</label>
              <input
                type="text"
                className="input w-full"
                name="price"
                placeholder="Coffee Price"
              />
            </fieldset>
            <fieldset className="fieldset bg-base-300 border-base-300 rounded-box w-xs border p-2">
              <label className="label">Details</label>
              <input
                type="text"
                className="input"
                name="details"
                placeholder="Coffee Deatails"
              />
            </fieldset>
            <fieldset className="fieldset bg-base-300 border-base-300 rounded-box border p-4">
              <label className="label">Image</label>
              <input
                type="text"
                className="input w-full"
                name="photo"
                placeholder="Coffee photo url"
              />
            </fieldset>
          </div>
          <button className="btn w-full bg-base-300 hover:bg-amber-50 mt-4">
            Add To Menu
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddMenu;

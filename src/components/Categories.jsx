import React, { use } from "react";
import { NavLink } from "react-router";

const categoryPromise = fetch("/categories.json").then((res) => res.json());
const Categories = () => {
  const categories = use(categoryPromise);
  return (
    <div>
      <h2 className="font-bold text-gray-800 text-[1.1rem]">所有類別({categories.length})</h2>
      <div className="grid grid-cols-1 mt-5 gap-3">
        {categories.map((category) => (
          <NavLink
            to={`/category/${category.id}`}
            className={
              "px-10 py-7 bg-base-100 btn border-0 font-semibold hover:bg-base-200 text-accent text-[1.1rem]" 
            }
            key={category.id}
          >
            {category.name}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Categories;

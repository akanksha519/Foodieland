import React from "react";

const Categories = () => {
  const cats = [
    { name: "Breakfast", img: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YnJlYWtmYXN0fGVufDB8fDB8fHww" },
    { name: "Vegan", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dmVnYW58ZW58MHx8MHx8fDA%3D" },
    { name: "Meat", img: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWVhdHxlbnwwfHwwfHx8MA%3D%3D" },
    { name: "Dessert", img: "https://plus.unsplash.com/premium_photo-1680172800885-61c5f1fc188e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZGVzc2VydHxlbnwwfHwwfHx8MA%3D%3D"},
    { name: "Lunch", img: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGx1bmNofGVufDB8fDB8fHww" },
    { name: "Chocolate", img: "https://plus.unsplash.com/premium_photo-1663858367001-89e5c92d1e0e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGZvb2R8ZW58MHx8MHx8fDA%3D" },
  ];

  return (
    <section className="categories">
      <h2>Categories</h2>
      <div className="category-list">
        {cats.map((c, i) => (
          <div key={i} className="category-card">
            <img src={c.img} alt={c.name} className="cat-img" />
            <p>{c.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;

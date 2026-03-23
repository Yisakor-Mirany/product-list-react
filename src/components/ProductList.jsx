import React from "react";

const ProductList = () => {
  const products = [
    {
      id: 1,
      name: "Laptop",
      description: "High-performance laptop for professionals.",
      price: 1200,
    },
    {
      id: 2,
      name: "Phone",
      description: "Latest smartphone with advanced features.",
      price: 800,
    },
    {
      id: 3,
      name: "Headphones",
      description: "Noise-cancelling over-ear headphones.",
      price: 200,
    },
    {
      id: 4,
      name: "Monitor",
      description: "4K Ultra HD display monitor.",
      price: 350,
    },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product List</h1>

      {products.map((product) => (
        <div
          key={product.id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "8px",
          }}
        >
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <p>
            <strong>${product.price}</strong>
          </p>
        </div>
      ))}
    </div>
  );
};

export default ProductList;

import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

export const Images = () => {
  const products = [
    {
      id: 1,
      name: 'Wireless Headphones',
      image: 'https://via.placeholder.com/300x200?text=Headphones',
    },
    {
      id: 2,
      name: 'Smart Watch',
      image: 'https://via.placeholder.com/300x200?text=Smart+Watch',
    },
    {
      id: 3,
      name: 'Digital Camera',
      image: 'https://via.placeholder.com/300x200?text=Camera',
    },
    {
      id: 4,
      name: 'Gaming Laptop',
      image: 'https://via.placeholder.com/300x200?text=Laptop',
    },
    {
      id: 5,
      name: 'Smartphone',
      image: 'https://via.placeholder.com/300x200?text=Smartphone',
    },
    {
      id: 6,
      name: 'Bluetooth Speaker',
      image: 'https://via.placeholder.com/300x200?text=Speaker',
    },
  ];

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Product Gallery</h2>
      <div className="row g-4">
        {products.map((product) => (
          <div className="col-sm-6 col-md-4" key={product.id}>
            <div className="card h-100 shadow-sm">
              <img
                src={product.image}
                className="card-img-top"
                alt={product.name}
              />
              <div className="card-body">
                <h5 className="card-title text-center">{product.name}</h5>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

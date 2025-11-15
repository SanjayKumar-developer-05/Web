import React, { useEffect, useState } from 'react';
import './Shopping.css';

const Shopping = () => {
  const [apidata, setapidata] = useState(null);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then((json) => {console.log(json);
        setapidata(json);
      });
  }, []);

  return (
    <div className="shopping-container">
      <h1>Shopping</h1>
      <div className="product-grid">
        {apidata?.map((data) => (
          <div key={data?.id} className="product-card">
            <div className="image-wrapper">
              <img src={data?.image} alt={data?.title} />
            </div>
            <h3 className="product-title">{data?.title}</h3>
            <p className="product-category">{data?.category}</p>
            <p className="product-price">${data?.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shopping;

import React from 'react';
import '../Components/Cart.css'
import one from '../assets/one.jpg';
import two from '../assets/two.jpg';
import three from '../assets/three.jpg';
import four from '../assets/four.jpg';
import five from '../assets/five.jpg';
import six from '../assets/six.jpg';
import seven from '../assets/seven.jpg';
import eight from '../assets/eight.jpg';

const Cart = () => {
  const products = [
    { id: 1, img: one, price: "$20" },
    { id: 2, img: two, price: "$25" },
    { id: 3, img: three, price: "$30" },
    { id: 4, img: four, price: "$40" },
    { id: 5, img: five, price: "$50" },
    { id: 6, img: six, price: "$60" },
    { id: 7, img: seven, price: "$70" },
    { id: 8, img: eight, price: "$80" },
  ];

  return (
    <div className="container my-4">
      <div className="row">
        {products.map((product) => (
          <div key={product.id} className="col-md-3 col-sm-6 mb-4">
            <div className="card h-100 text-center shadow-sm">
              <img
                src={product.img}
                className="card-img-top"
                alt={`Product ${product.id}`}
                style={{ height: "180px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">{product.price}</h5>
                <button className="btn btn-primary">Buy Now</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cart;

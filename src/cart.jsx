import { useEffect, useState } from "react";

export default function Cart() {
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
    
  }, [cart]);

  useEffect(() => {
    window.addToCart = (product) => {
      setCart((prev) => [...prev, product]);
    };
  }, []);

  const removeItem = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const total = cart.reduce((sum, p) => sum + p.price, 0);

  const list = document.getElementById("react-cart");

  cart.map((product, index) => {
      const div = document.createElement("div");
      div.className = "cart";
      div.id = "cart";


      div.innerHTML = `
        <img src="${product.image}" width="80" />
        <h4>${product.title}</h4>
        <p>$${product.price}</p>
        <button>Olib tashlash</button>
      `;

      div.querySelector("button").onclick = () => {
        removeItem(index);
      };

      list.appendChild(div);
    });
  return (
    <>
      {/* <nav>
        <div className="left">
            <h1>Mini-market-place</h1>
        </div>
        <div className="right">
            <div className="btns">
                <a href="/">Products</a>
                <a href="/">Cart</a>
            </div>
        </div>
      </nav> */}
      <div>
        {cart.map((item, index) => (
          <div key={index}>
            <span>{item.title}</span>
            <button onClick={() => removeItem(index)}>X</button>
          </div>
        ))}

        <hr />
        <p>Items: {cart.length}</p>
        <p>Total: ${total.toFixed(2)}</p>
      </div>
    </>
  );
}

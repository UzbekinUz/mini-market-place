fetch('https://fakestoreapi.com/products')
    .then(res => res.json())
    .then(products => {
        const list = document.getElementById('product-list');

        products.map((product) => {
            //  console.log({product});

            const div = document.createElement('div');
            div.className = 'product';


            div.innerHTML = `
        <img src="${product.image}" width="80" />
        <h4>${product.title}</h4>
        <p>$${product.price}</p>
        <button>Add to cart</button>
      `;

            div.querySelector('button').onclick = () => {
                window.addToCart(product);
            };

            list.appendChild(div);
        });
    });

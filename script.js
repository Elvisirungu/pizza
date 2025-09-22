

     let total = 0;

    function addToCart(name, price) {
      const cart = document.getElementById('cart');
      const item = document.createElement('li');
      item.textContent = name + ' - KES ' + price;
      cart.appendChild(item);

      total += price;
      document.getElementById('total').textContent = 'Total: KES ' + total;
    }

    function clearCart() {
      document.getElementById('cart').innerHTML = '';
      total = 0;
      document.getElementById('total').textContent = 'Total: KES 0';
    }g


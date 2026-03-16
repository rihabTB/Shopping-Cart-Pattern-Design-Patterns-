//global cart array
let cart = [];

//adding item to cart
function addItem(name, quantity, price) {
  cart.push({
    name: name,
    quantity: quantity,
    price: price
  });
}

//view cart items
function viewCart() {
  let total = 0;

  if (cart.length === 0) {
    console.log("Cart is empty");
    return;
  }

  cart.forEach(item => {
    let itemTotal = item.quantity * item.price;
    total += itemTotal;

    console.log(`${item.name} (x${item.quantity}) - ${itemTotal.toFixed(2)} TND`);
  });

  console.log(`Total: ${total.toFixed(2)} TND`);
}

//remove item by name
function removeItem(name) {
  cart = cart.filter(item => item.name !== name);
}

//clear cart
function clearCart() {
  cart = [];
}

//example
addItem("Apple", 2, 1.5);
addItem("Orange", 3, 2.0);

viewCart();

removeItem("Apple");

viewCart();
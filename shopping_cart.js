class Product {
  constructor(id, name, price) {
    this.id = id;
    this.name = name;
    this.price = price;
  }
}

class ShoppingCartItem {
  constructor(product, quantity) {
    this.product = product;
    this.quantity = quantity;
  }

  getTotalPrice() {
    return this.product.price * this.quantity;
  }
}

class ShoppingCart {
  constructor() {
    this.items = [];
  }

  getTotalItems() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  addItem(product, quantity) {
    this.items.push(new ShoppingCartItem(product, quantity));
  }

  removeItem(productId) {
    this.items = this.items.filter((item) => item.product.id !== productId);
  }

  displayCart() {
    console.log("Total items:", this.getTotalItems());
    for (const item of this.items) {
      console.log(
        `${item.product.name} x${item.quantity} = $${item.getTotalPrice()}`
      );
    }
  }
}


const p1 = new Product(1, "Book", 15);
const p2 = new Product(2, "Pen", 3);

const cart = new ShoppingCart();
cart.addItem(p1, 2);
cart.addItem(p2, 4);
cart.displayCart();

cart.removeItem(2);
cart.displayCart();
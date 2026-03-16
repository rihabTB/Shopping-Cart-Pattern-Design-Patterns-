# Shopping Cart System 

## Project Overview
This small project demonstrates the difference between **procedural programming** and **design pattern-based programming** in JavaScript.

The goal was to first build a **simple shopping cart system using procedural programming**, then **refactor the same system using a design pattern** to improve code organization, maintainability, and scalability.

---

# Part 1: Procedural Programming

In the first implementation, the shopping cart system is built using **procedural programming principles**.

### Characteristics
- Uses **global variables** to store cart data.
- Uses **functions** to manipulate the cart.
- Simple but less scalable for larger applications.

### Features
- Add items to the cart
- View cart items and total price
- Remove an item by name
- Clear the entire cart

### Example Usage

```javascript
addItem("Apple", 2, 1.5);
addItem("Orange", 3, 2.0);

viewCart();

/*
Output:
Apple (x2) - 3.00 TND
Orange (x3) - 6.00 TND
Total: 9.00 TND
*/

removeItem("Apple");

viewCart();

/*
Output:
Orange (x3) - 6.00 TND
Total: 6.00 TND
*/
```

---

# Part 2: Refactoring Using a Design Pattern

The system was refactored using the **Module Pattern**.

### Why Module Pattern?

The **Module Pattern** allows us to:
- Encapsulate data
- Avoid global variables
- Expose only the necessary functions
- Improve maintainability

### Improvements Over Procedural Version

| Procedural Version | Module Pattern Version |
|---|---|
| Uses global variables | Data is private inside the module |
| Functions exist globally | Functions are encapsulated |
| Harder to maintain | More organized and scalable |

---

# Project Structure

```
shopping-cart-system
│
├── procedural-cart.js
├── module-cart.js
└── README.md
```

---


# Reflection Report

During this exercise, the main challenge was transforming a procedural implementation into a design-pattern-based solution. In the procedural version, the shopping cart relied on global variables and standalone functions. While this approach was simple and easy to implement, it made the code less organized and more prone to errors. Global variables can be modified from anywhere in the program, which may cause unexpected behavior in larger applications.

Refactoring the system using the Module Pattern improved the structure of the code significantly. By encapsulating the cart data inside a closure, the internal state of the cart became private and protected from direct external modification. Only the exposed functions can interact with the cart data.

Another benefit is reducing global scope pollution. Instead of multiple global variables and functions, all cart operations are organized inside one module.

Design patterns are especially useful for building scalable and maintainable applications. While procedural programming works well for small scripts, design patterns provide better structure and reusability for larger projects.
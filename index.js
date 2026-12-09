let products = [
    { name: "Milk", price: 2.50 },
    { name: "Bread", price: 3.00 },
    { name: "Eggs", price: 4.50 },
    { name: "Sugar", price: 2.75 }
];
let cart = [];

let transactionStarted = false; // Tracks if transaction has started

const MAX_QUANTITY = 9; // limit for one product

const TAX_RATE = 0.05; // Tax rate

//lets get all dom elements 
const newProductInput = document.getElementById("newProduct");
const addProductBtn = document.getElementById("addProductBtn");

const productList = document.getElementById("productList");
const productPrice = document.getElementById("productPrice");
const addPriceBtn = document.getElementById("addPriceBtn");

const newTransactionBtn = document.getElementById("newTransactionBtn");

const checkoutProduct = document.getElementById("checkoutProduct");
const quantityInput = document.getElementById("quantity");
const addToCartBtn = document.getElementById("addToCartBtn");

const payBtn = document.getElementById("payBtn");

const receiptMessage = document.querySelector(".receipt-message");
const receiptItems = document.getElementById("receiptItems");

const receiptDate = document.getElementById("receiptDate");
const receiptTime = document.getElementById("receiptTime");

const subtotalDisplay = document.getElementById("subtotal");
const taxDisplay = document.getElementById("tax");
const grandTotalDisplay = document.getElementById("grandTotal");

//our function 
function displayProducts() {

    // Clear previous options
    productList.innerHTML = '<option value="">Select Product</option>';

    checkoutProduct.innerHTML = '<option value="">Select Product</option>';

    // Loop through the products array
    for (let i = 0; i < products.length; i++) {

        let product = products[i];

        // Add product to Admin dropdown
        let adminOption = document.createElement("option");

        adminOption.value = product.name;
        adminOption.textContent = product.name;

        productList.appendChild(adminOption);


        // Add product to Checkout dropdown
        let checkoutOption = document.createElement("option");

        checkoutOption.value = product.name;

        checkoutOption.textContent =
            product.name + " - $" + product.price.toFixed(2);

        checkoutProduct.appendChild(checkoutOption);
    }
}

// Display the initial products
displayProducts();
// adding new product 
addProductBtn.addEventListener("click", function () {

    let name = newProductInput.value.trim();

    // Check if product name is empty
    if (name === "") {
        alert("Please enter a product name.");
        return;
    }

    // Check whether product already exists
    let existingProduct = products.find(function (product) {
        return product.name.toLowerCase() === name.toLowerCase();
    });

    if (existingProduct) {
        alert("This product already exists.");
        return;
    }

    // Add product to the array
    products.push({
        name: name,
        price: 0
    });

    // Update both dropdowns
    displayProducts();

    // Clear input
    newProductInput.value = "";

    alert(name + " has been added successfully. Please set its price.");
});

// number pad interactive 
const numberButtons = document.querySelectorAll(".number-btn");

numberButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        if (!transactionStarted) {
            alert("Please start a new transaction first.");
            return;
        }

        // Get the number from the button
        let number = Number(button.dataset.number);

        // Put the number in the quantity input
        quantityInput.value = number;
    });
});


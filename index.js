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

// Admin sets price of product

addPriceBtn.addEventListener("click", function () {

    let selectedProduct = productList.value;

    let price = Number(productPrice.value);

    // Check if a product was selected
    if (selectedProduct === "") {
        alert("Please select a product.");
        return;
    }

    // Validate price
    if (
        productPrice.value.trim() === "" ||
        !Number.isFinite(price) ||
        price <= 0
    ) {
        alert("Please enter a valid price greater than zero.");
        return;
    }

    // Find the selected product in the array
    let product = products.find(function (item) {
        return item.name === selectedProduct;
    });

    if (product) {

        // Update product price
        product.price = price;

        // Refresh dropdowns
        displayProducts();

        // Keep the selected product selected
        productList.value = selectedProduct;

        // Clear price input
        productPrice.value = "";

        alert("Price updated successfully.");
    }
});

// New transaction 

newTransactionBtn.addEventListener("click", function () {

    // Empty the cart array
    cart = [];

    // Start a new transaction
    transactionStarted = true;

    // Reset quantity and product selection
    checkoutProduct.value = "";
    quantityInput.value = "";

    // Remove previous receipt items
    receiptItems.innerHTML = "";

    // Reset receipt date and time
    receiptDate.textContent = "--";
    receiptTime.textContent = "--";

    // Reset receipt totals
    subtotalDisplay.textContent = "$0.00";
    taxDisplay.textContent = "$0.00";
    grandTotalDisplay.textContent = "$0.00";

    // Show initial receipt message
    receiptMessage.textContent = "No transaction yet.";

    alert("New transaction started!");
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

// product to cart

addToCartBtn.addEventListener("click", function () {

    if (!transactionStarted) {
        alert("Please start a new transaction first.");
        return;
    }

    let selectedProduct = checkoutProduct.value;

    let quantity = Number(quantityInput.value);

    // Check product selection
    if (selectedProduct === "") {
        alert("Please select a product.");
        return;
    }

    // Validate quantity
    if (
        quantityInput.value.trim() === "" ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > MAX_QUANTITY
    ) {
        alert("Quantity must be between 1 and 9.");
        return;
    }

    // Find the selected product
    let product = products.find(function (item) {
        return item.name === selectedProduct;
    });

    if (!product) {
        alert("Product not found.");
        return;
    }

    // Check whether product has a price
    if (product.price <= 0) {
        alert("Please set the price of this product first.");
        return;
    }

    // Check whether the product is already in the cart
    let cartItem = cart.find(function (item) {
        return item.name === selectedProduct;
    });

    if (cartItem) {

        // Do not allow more than 9 units of one product
        if (cartItem.quantity + quantity > MAX_QUANTITY) {
            alert("Maximum quantity for one product is 9.");
            return;
        }

        // Increase existing quantity
        cartItem.quantity += quantity;

    } else {

        // Add a new item to the cart
        cart.push({
            name: product.name,
            price: product.price,
            quantity: quantity
        });
    }

    // Clear inputs
    checkoutProduct.value = "";
    quantityInput.value = "";

    alert(selectedProduct + " added to cart successfully.");
});

// 9. GENERATE THE RECEIPT

function generateReceipt() {

    // Clear previous receipt items
    receiptItems.innerHTML = "";

    // Get current date and time
    let now = new Date();

    receiptDate.textContent = now.toLocaleDateString();

    receiptTime.textContent = now.toLocaleTimeString();

    // Variable for subtotal
    let subtotal = 0;

    // Loop through cart items
    for (let i = 0; i < cart.length; i++) {

        let item = cart[i];

        // Calculate individual product total
        let itemTotal = item.price * item.quantity;

        // Add item total to subtotal
        subtotal += itemTotal;

        // Create a new table row
        let row = document.createElement("tr");

        // Create table cells
        let nameCell = document.createElement("td");
        let priceCell = document.createElement("td");
        let quantityCell = document.createElement("td");
        let totalCell = document.createElement("td");

        // Insert values into cells
        nameCell.textContent = item.name;

        priceCell.textContent = "$" + item.price.toFixed(2);

        quantityCell.textContent = item.quantity;

        totalCell.textContent = "$" + itemTotal.toFixed(2);

        // Add cells to the row
        row.appendChild(nameCell);
        row.appendChild(priceCell);
        row.appendChild(quantityCell);
        row.appendChild(totalCell);

        // Add row to receipt table
        receiptItems.appendChild(row);
    }

    // Calculate 5% tax
    let tax = subtotal * TAX_RATE;

    // Calculate grand total
    let grandTotal = subtotal + tax;

    // Display totals
    subtotalDisplay.textContent = "$" + subtotal.toFixed(2);

    taxDisplay.textContent = "$" + tax.toFixed(2);

    grandTotalDisplay.textContent = "$" + grandTotal.toFixed(2);

    // Hide the initial receipt message
    receiptMessage.textContent = "Thank you for your purchase!";

}

// 10. PAY BUTTON

payBtn.addEventListener("click", function () {

    if (!transactionStarted) {
        alert("Please start a new transaction first.");
        return;
    }

    // Check if cart is empty
    if (cart.length === 0) {
        alert("Your cart is empty. Please add products first.");
        return;
    }

    // Generate receipt
    generateReceipt();

    // Finish the transaction
    transactionStarted = false;

    // Clear checkout inputs
    checkoutProduct.value = "";
    quantityInput.value = "";

    alert("Payment successful! Your receipt is ready.");
});
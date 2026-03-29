//Chechout handle
function handleCheckout(event) {
    event.preventDefault(); // stop page reload

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    // Save purchases
    let purchases = JSON.parse(localStorage.getItem("purchases")) || [];
    purchases = purchases.concat(cart);

    localStorage.setItem("purchases", JSON.stringify(purchases));

    // Clear cart
    localStorage.removeItem("cart");

    alert("Payment successful! Redirecting to your library...");

    window.location.href = "/Codes/library.html";
}
//Cart function
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayCart() {
    let cartBody = document.getElementById("cartBody");
    cartBody.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        let subtotal = item.price * item.quantity;
        total += subtotal;

        cartBody.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>${item.type}</td>
                <td>${item.price}</td>
                <td>
                    <input style="font-size:90%;" type="number" value="${item.quantity}" min="1"
                    onchange="updateQuantity(${index}, this.value)">
                </td>
                <td>${subtotal.toFixed(2)}</td>
                <td><button onclick="removeItem(${index})">X</button></td>
            </tr>
        `;
    });

    let tax = total * 0.15;
    let finalTotal = total + tax;

    document.getElementById("summary").innerHTML =
        `<br></br>Subtotal: $${total.toFixed(2)} &nbsp;&nbsp;&nbsp;| Tax: $${tax.toFixed(2)} &nbsp;&nbsp;&nbsp;| Total: $${finalTotal.toFixed(2)}`;
}

function updateQuantity(index, qty) {
    cart[index].quantity = parseInt(qty);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

function clearCart() {
    cart = [];
    localStorage.removeItem("cart");
    displayCart();
}

// load cart
displayCart();

//Continue to Checkout
function goToCheckout() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let isLoggedIn = localStorage.getItem("loggedIn");

    //If not logged in
    if (!isLoggedIn) {
        alert("Please login before checkout.");
        window.location.href = "/Codes/login.html";
        return;
    }
    if (isLoggedIn === "true") {
        alert("You are logged in. Proceeding to checkout.");
        window.location.href = "/Codes/checkout.html";
    }

    //If cart is empty
    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    // Go to checkout page
    window.location.href = "/Codes/checkout.html";
}
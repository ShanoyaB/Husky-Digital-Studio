//load cart 
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayCheckout() {
    let body = document.getElementById("checkoutBody");
    body.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        let subtotal = item.proce * item.quantity;
        total += subtotal;

        body.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>$${item.price}</td>
                <td>${item.quantity}</td>
                <td>$${subtotal.toFixed(2)}</td>
            </tr>
        `;
    });
    let tax = total * 0.15;
    let finalTotal = total + tax;

    document.getElementById("checkoutTotal").innerHTML =
        `Subtotal: $${total.toFixed(2)} | Tax: $${tax.toFixed(2)} | Total: $${finalTotal.toFixed(2)}`;
}

displayCheckout();

//Form Validation and purchase process
function processCheckout(event){
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let address = document.getElementById("address").value;
    let card = document.getElementById("card").value;
    let cvv = document.getElementById("cvv").value;
}
//🔒 VALIDATION (IMPORTANT FOR MARKS)
if (!name || !email || !address || !card || !cvv) {
    alert("Please fill in all fields.");
    return;
}

if (card.length < 12) {
    alert("Invalid card number.");
    return;
}

if (cvv.length !== 3) {
    alert("Invalid CVV.");
    return;
}

if (cart.length === 0) {
    alert("Cart is empty!");
    return;
}

// 💾 SAVE PURCHASES
let purchases = JSON.parse(localStorage.getItem("purchases")) || [];
purchases = purchases.concat(cart);

localStorage.setItem("purchases", JSON.stringify(purchases));

// 🧹 CLEAR CART
localStorage.removeItem("cart");

alert("Payment successful!");

// 🔁 REDIRECT
window.location.href = "/Codes/library.html";

//Cancel Button
function cancelcheckout() {
    if (confirm("Cancel checkout?")) {
        window.location.href = "/Codes/cart.html";
    }
}
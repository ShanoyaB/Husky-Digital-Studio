
//Slideshow script
let slideIndex = 1;
    showSlides(slideIndex);

    function plusSlides(n) {
    showSlides(slideIndex += n);
    }

    function currentSlide(n) {
    showSlides(slideIndex = n);
    }

    function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("mySlides");
    let dots = document.getElementsByClassName("dot");
    if (n > slides.length) {slideIndex = 1}    
    if (n < 1) {slideIndex = slides.length}
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
    }
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }
    slides[slideIndex-1].style.display = "block";  
    dots[slideIndex-1].className += " active";
}
//Go to cart page
function goToCart(name){
    let safeName = name.replace(/ /g, "%20");
    window.open(`/Codes/cart.html`, "_self");
}
//Add to cart functionality
function addToCart(name, type, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ name, type, price, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name + " added to cart!");
}

function readBook(name) {
    let safeName = name.replace(/ /g, "%20");
    window.open(`/Assets/books/${safeName}.pdf`, "_blank");
}

function unlockAudio(name) {

    let audio = document.getElementById(`audio-${name}`);
    let lockText = document.getElementById(`lock-${name}`);

    let purchases = JSON.parse(localStorage.getItem("purchases")) || [];

    let isPurchased = purchases.some(item => item.name === name);

    if (isPurchased) {
        audio.disabled = false;
        audio.play();
        lockText.innerText = "Unlocked";
        lockText.className = "status unlocked";
    } else {
        alert("This audio is locked. Please purchase it first.");
    }
}
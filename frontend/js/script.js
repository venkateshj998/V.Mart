/* =====================================================
   V.MART - SHOPPING CART & CHECKOUT SYSTEM
===================================================== */


/* =====================================================
   PRODUCT DATA
===================================================== */

const products = [
    {
        id: 1,
        name: "Classic T-Shirt",
        price: 599,
        image: "images/tshirt.png"
    },
    {
        id: 2,
        name: "Running Shoes",
        price: 1999,
        image: "images/shoes.png"
    },
    {
        id: 3,
        name: "Wireless Earphones",
        price: 999,
        image: "images/earphones.png"
    },
    {
        id: 4,
        name: "Smart Watch",
        price: 1499,
        image: "images/smartwatch.png"
    }
];


/* =====================================================
   CART
===================================================== */

let cart = JSON.parse(localStorage.getItem("vmartCart")) || [];


/* =====================================================
   SAVE CART
===================================================== */

function saveCart() {
    localStorage.setItem("vmartCart", JSON.stringify(cart));
}


/* =====================================================
   ADD TO CART
===================================================== */

function addToCart(productId) {

    const product = products.find(p => p.id === productId);

    if (!product) {
        return;
    }

    const existingProduct = cart.find(item => item.id === productId);

    if (existingProduct) {

        existingProduct.quantity += 1;

    } else {

        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });

    }

    saveCart();

    updateCartCount();

    alert(product.name + " added to cart!");

}


/* =====================================================
   UPDATE CART COUNT
===================================================== */

function updateCartCount() {

    const cartLinks = document.querySelectorAll('a[href="#cart"]');

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartLinks.forEach(link => {

        link.innerHTML = "🛒 Cart";

        if (totalItems > 0) {
            link.innerHTML = "🛒 Cart (" + totalItems + ")";
        }

    });

}


/* =====================================================
   REMOVE FROM CART
===================================================== */

function removeFromCart(productId) {

    cart = cart.filter(item => item.id !== productId);

    saveCart();

    updateCartCount();

    renderCart();

}


/* =====================================================
   INCREASE QUANTITY
===================================================== */

function increaseQuantity(productId) {

    const item = cart.find(item => item.id === productId);

    if (item) {
        item.quantity += 1;
    }

    saveCart();

    renderCart();

    updateCartCount();

}


/* =====================================================
   DECREASE QUANTITY
===================================================== */

function decreaseQuantity(productId) {

    const item = cart.find(item => item.id === productId);

    if (!item) {
        return;
    }

    if (item.quantity > 1) {

        item.quantity -= 1;

    } else {

        cart = cart.filter(item => item.id !== productId);

    }

    saveCart();

    renderCart();

    updateCartCount();

}


/* =====================================================
   CALCULATE CART TOTAL
===================================================== */

function getCartTotal() {

    return cart.reduce(
        (total, item) =>
            total + (item.price * item.quantity),
        0
    );

}


/* =====================================================
   SHOW CART
===================================================== */

function showCart() {

    const cartSection =
        document.querySelector(".cart-section");

    const productsSection =
        document.querySelector(".products");

    const categoriesSection =
        document.querySelector(".categories");

    const heroSection =
        document.querySelector(".hero");

    const checkoutSection =
        document.querySelector(".checkout-section");


    if (heroSection) {
        heroSection.style.display = "none";
    }

    if (categoriesSection) {
        categoriesSection.style.display = "none";
    }

    if (productsSection) {
        productsSection.style.display = "none";
    }

    if (checkoutSection) {
        checkoutSection.style.display = "none";
    }

    if (cartSection) {

        cartSection.style.display = "block";

        renderCart();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

}


/* =====================================================
   RENDER CART
===================================================== */

function renderCart() {

    const cartSection =
        document.querySelector(".cart-section");

    if (!cartSection) {
        return;
    }


    if (cart.length === 0) {

        cartSection.innerHTML = `

            <div class="cart-container">

                <h2>Shopping Cart</h2>

                <div class="cart-total">

                    <h3>Your cart is empty.</h3>

                    <button onclick="goBackToShop()">
                        Continue Shopping
                    </button>

                </div>

            </div>

        `;

        return;
    }


    let cartHTML = `

        <div class="cart-container">

            <h2>Shopping Cart</h2>

    `;


    cart.forEach(item => {

        const itemTotal =
            item.price * item.quantity;


        cartHTML += `

            <div class="cart-item">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >

                <div class="cart-details">

                    <h3>
                        ${item.name}
                    </h3>

                    <p>
                        Price: ₹${item.price.toLocaleString("en-IN")}
                    </p>

                    <p>
                        Quantity:

                        <button
                            onclick="decreaseQuantity(${item.id})"
                        >
                            −
                        </button>

                        <strong>
                            ${item.quantity}
                        </strong>

                        <button
                            onclick="increaseQuantity(${item.id})"
                        >
                            +
                        </button>

                    </p>

                    <p>
                        Item Total:
                        <strong>
                            ₹${itemTotal.toLocaleString("en-IN")}
                        </strong>
                    </p>

                    <button
                        onclick="removeFromCart(${item.id})"
                    >
                        Remove
                    </button>

                </div>

            </div>

        `;

    });


    const total = getCartTotal();


    cartHTML += `

            <div class="cart-total">

                <h2>
                    Total:
                    ₹${total.toLocaleString("en-IN")}
                </h2>

                <button
                    onclick="showCheckout()"
                >
                    Proceed to Checkout
                </button>

                <button
                    onclick="goBackToShop()"
                >
                    Continue Shopping
                </button>

            </div>

        </div>

    `;


    cartSection.innerHTML = cartHTML;

}


/* =====================================================
   SHOW CHECKOUT
===================================================== */

function showCheckout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;
    }


    const heroSection =
        document.querySelector(".hero");

    const categoriesSection =
        document.querySelector(".categories");

    const productsSection =
        document.querySelector(".products");

    const cartSection =
        document.querySelector(".cart-section");

    const checkoutSection =
        document.querySelector(".checkout-section");


    if (heroSection) {
        heroSection.style.display = "none";
    }

    if (categoriesSection) {
        categoriesSection.style.display = "none";
    }

    if (productsSection) {
        productsSection.style.display = "none";
    }

    if (cartSection) {
        cartSection.style.display = "none";
    }

    if (checkoutSection) {

        checkoutSection.style.display = "block";

        updateCheckoutTotal();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

}


/* =====================================================
   UPDATE CHECKOUT TOTAL
===================================================== */

function updateCheckoutTotal() {

    const total = getCartTotal();


    const subtotal =
        document.getElementById("checkoutSubtotal");

    const checkoutTotal =
        document.getElementById("checkoutTotal");


    if (subtotal) {

        subtotal.textContent =
            "₹" + total.toLocaleString("en-IN");

    }


    if (checkoutTotal) {

        checkoutTotal.textContent =
            "₹" + total.toLocaleString("en-IN");

    }

}


/* =====================================================
   GO BACK TO SHOP
===================================================== */

function goBackToShop() {

    const heroSection =
        document.querySelector(".hero");

    const categoriesSection =
        document.querySelector(".categories");

    const productsSection =
        document.querySelector(".products");

    const cartSection =
        document.querySelector(".cart-section");

    const checkoutSection =
        document.querySelector(".checkout-section");


    if (heroSection) {
        heroSection.style.display = "flex";
    }

    if (categoriesSection) {
        categoriesSection.style.display = "block";
    }

    if (productsSection) {
        productsSection.style.display = "block";
    }

    if (cartSection) {
        cartSection.style.display = "none";
    }

    if (checkoutSection) {
        checkoutSection.style.display = "none";
    }


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =====================================================
   PLACE ORDER
===================================================== */

function placeOrder() {

    const name =
        document.getElementById("customerName").value.trim();

    const phone =
        document.getElementById("customerPhone").value.trim();

    const email =
        document.getElementById("customerEmail").value.trim();

    const address =
        document.getElementById("customerAddress").value.trim();

    const city =
        document.getElementById("customerCity").value.trim();

    const pin =
        document.getElementById("customerPin").value.trim();


    /* ---------------------------------------------
       CHECK REQUIRED FIELDS
    --------------------------------------------- */

    if (
        !name ||
        !phone ||
        !email ||
        !address ||
        !city ||
        !pin
    ) {

        alert(
            "Please fill in all customer details."
        );

        return;
    }


    /* ---------------------------------------------
       MOBILE VALIDATION
    --------------------------------------------- */

    const phonePattern = /^[6-9]\d{9}$/;

    if (!phonePattern.test(phone)) {

        alert(
            "Please enter a valid 10-digit mobile number."
        );

        return;
    }


    /* ---------------------------------------------
       EMAIL VALIDATION
    --------------------------------------------- */

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert(
            "Please enter a valid email address."
        );

        return;
    }


    /* ---------------------------------------------
       PIN VALIDATION
    --------------------------------------------- */

    const pinPattern = /^\d{6}$/;

    if (!pinPattern.test(pin)) {

        alert(
            "Please enter a valid 6-digit PIN code."
        );

        return;
    }


    /* ---------------------------------------------
       PAYMENT METHOD
    --------------------------------------------- */

    const payment =
        document.querySelector(
            'input[name="payment"]:checked'
        );


    if (!payment) {

        alert(
            "Please select a payment method."
        );

        return;
    }


    let paymentName;


    if (payment.value === "cod") {

        paymentName =
            "Cash on Delivery";

    } else if (payment.value === "upi") {

        paymentName =
            "UPI";

    } else {

        paymentName =
            "Credit / Debit Card";

    }


    /* ---------------------------------------------
       ORDER ID
    --------------------------------------------- */

    const orderId =
        "VM" +
        Date.now().toString().slice(-8);


    /* ---------------------------------------------
       TOTAL
    --------------------------------------------- */

    const total =
        getCartTotal();


    /* ---------------------------------------------
       SAVE ORDER
    --------------------------------------------- */

    const order = {

        orderId: orderId,

        customer: {

            name: name,
            phone: phone,
            email: email,
            address: address,
            city: city,
            pin: pin

        },

        items: [...cart],

        paymentMethod: paymentName,

        total: total,

        date: new Date().toLocaleString("en-IN")

    };


    localStorage.setItem(
        "vmartLastOrder",
        JSON.stringify(order)
    );


    /* ---------------------------------------------
       SHOW SUCCESS PAGE
    --------------------------------------------- */

    showOrderSuccess(order);


    /* ---------------------------------------------
       CLEAR CART
    --------------------------------------------- */

    cart = [];

    saveCart();

    updateCartCount();

}


/* =====================================================
   ORDER SUCCESS
===================================================== */

function showOrderSuccess(order) {

    const heroSection =
        document.querySelector(".hero");

    const categoriesSection =
        document.querySelector(".categories");

    const productsSection =
        document.querySelector(".products");

    const cartSection =
        document.querySelector(".cart-section");

    const checkoutSection =
        document.querySelector(".checkout-section");


    if (heroSection) {
        heroSection.style.display = "none";
    }

    if (categoriesSection) {
        categoriesSection.style.display = "none";
    }

    if (productsSection) {
        productsSection.style.display = "none";
    }

    if (cartSection) {
        cartSection.style.display = "none";
    }

    if (checkoutSection) {
        checkoutSection.style.display = "none";
    }


    let successSection =
        document.querySelector(".order-success");


    if (!successSection) {

        successSection =
            document.createElement("section");

        successSection.className =
            "order-success";

        document.body.insertBefore(
            successSection,
            document.querySelector("footer")
        );

    }


    successSection.innerHTML = `

        <div style="
            max-width: 850px;
            margin: 60px auto;
            padding: 45px;
            background: white;
            border-radius: 15px;
            text-align: center;
            box-shadow: 0 5px 25px rgba(0,0,0,0.10);
        ">

            <div style="
                font-size: 60px;
                margin-bottom: 15px;
            ">
                ✓
            </div>

            <h1 style="
                color: #111827;
                margin-bottom: 12px;
            ">
                Order Placed Successfully!
            </h1>

            <p style="
                color: #555;
                font-size: 17px;
                margin-bottom: 30px;
            ">
                Thank you for shopping with V.Mart.
            </p>


            <div style="
                text-align: left;
                background: #f7f7f7;
                padding: 25px;
                border-radius: 10px;
                margin-bottom: 25px;
            ">

                <h3 style="margin-bottom: 18px;">
                    Order Details
                </h3>

                <p>
                    <strong>Order ID:</strong>
                    ${order.orderId}
                </p>

                <p>
                    <strong>Customer:</strong>
                    ${order.customer.name}
                </p>

                <p>
                    <strong>Payment:</strong>
                    ${order.paymentMethod}
                </p>

                <p>
                    <strong>Delivery Address:</strong>
                    ${order.customer.address},
                    ${order.customer.city} -
                    ${order.customer.pin}
                </p>

                <p>
                    <strong>Total Amount:</strong>
                    ₹${order.total.toLocaleString("en-IN")}
                </p>

            </div>


            <p style="
                color: #555;
                margin-bottom: 25px;
            ">
                Your order will be delivered soon.
            </p>


            <button
                onclick="goBackToShop()"
                style="
                    background: #111827;
                    color: white;
                    border: none;
                    padding: 13px 25px;
                    border-radius: 7px;
                    cursor: pointer;
                    font-size: 15px;
                "
            >
                Continue Shopping
            </button>

        </div>

    `;


    successSection.style.display =
        "block";


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =====================================================
   NAVIGATION
===================================================== */

function setupNavigation() {

    const cartLink =
        document.querySelector('a[href="#cart"]');


    if (cartLink) {

        cartLink.addEventListener(
            "click",
            function(event) {

                event.preventDefault();

                showCart();

            }
        );

    }


    const homeLinks =
        document.querySelectorAll('a[href="#"]');


    homeLinks.forEach(link => {

        link.addEventListener(
            "click",
            function(event) {

                event.preventDefault();

                goBackToShop();

            }
        );

    });

}


/* =====================================================
   PRODUCT BUTTONS
===================================================== */

function setupProductButtons() {

    const buttons =
        document.querySelectorAll(".product button");


    buttons.forEach((button, index) => {

        button.addEventListener(
            "click",
            function() {

                if (products[index]) {

                    addToCart(
                        products[index].id
                    );

                }

            }
        );

    });

}


/* =====================================================
   SHOP NOW BUTTON
===================================================== */

function setupShopNowButton() {

    const shopNowButton =
        document.querySelector(".hero-content button");


    if (shopNowButton) {

        shopNowButton.addEventListener(
            "click",
            function() {

                const productsSection =
                    document.querySelector(".products");


                if (productsSection) {

                    productsSection.scrollIntoView({
                        behavior: "smooth"
                    });

                }

            }
        );

    }

}


/* =====================================================
   INITIALIZE WEBSITE
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        updateCartCount();

        setupNavigation();

        setupProductButtons();

        setupShopNowButton();

    }
);
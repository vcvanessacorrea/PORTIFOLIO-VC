const products = [
    { 
        id: 1, 
        name: "Camiseta Preto Básica", 
        price: 49.90, 
        img: "https://images.pexels.com/photos/428340/pexels-photo-428340.jpeg?auto=compress&cs=tinysrgb&h=350" 
    },
    { 
        id: 2, 
        name: "Tênis Casual Branco", 
        price: 199.90, 
        img: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&h=350" 
    },
    { 
        id: 3, 
        name: "Relógio Moderno", 
        price: 149.90, 
        img: "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&h=350" 
    },
];

const container = document.querySelector(".products-container");
const cart = document.getElementById("cart");
const cartItems = document.getElementById("cart-items");
const totalElement = document.getElementById("total");

let cartArray = JSON.parse(localStorage.getItem("cart")) || [];
let total = cartArray.reduce((sum, item) => sum + item.price, 0);

function loadProducts() {
    products.forEach(product => {
        container.innerHTML += `
            <div class="card">
                <img src="${product.img}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>R$ ${product.price.toFixed(2)}</p>
                <button onclick="addToCart(${product.id})">Adicionar ao Carrinho</button>
            </div>
        `;
    });
}

function addToCart(id) {
    const item = products.find(p => p.id === id);
    cartArray.push(item);
    total += item.price;
    localStorage.setItem("cart", JSON.stringify(cartArray));
    updateCart();
    toggleCart(); // abre o carrinho ao adicionar
}

function removeItem(index) {
    total -= cartArray[index].price;
    cartArray.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cartArray));
    updateCart();
}

function updateCart() {
    cartItems.innerHTML = "";
    cartArray.forEach((item, index) => {
        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name} — R$ ${item.price.toFixed(2)}</span>
                <button class="remove-btn" onclick="removeItem(${index})">X</button>
            </div>
        `;
    });
    totalElement.innerText = total.toFixed(2);
}

function toggleCart() {
    cart.classList.toggle("active");
}

function finalizarCompra() {
    window.location.href = "checkout.html";
}

// Inicialização
loadProducts();
updateCart();

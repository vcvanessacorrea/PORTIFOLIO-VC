let cartArray = JSON.parse(localStorage.getItem("cart")) || [];
let total = cartArray.reduce((sum, item) => sum + item.price, 0);

const checkoutItems = document.getElementById("checkout-items");
const checkoutTotal = document.getElementById("checkout-total");

function carregarCheckout() {
    checkoutItems.innerHTML = "";
    cartArray.forEach(item => {
        checkoutItems.innerHTML += `
            <div class="checkout-item">
                <span>${item.name}</span>
                <strong>R$ ${item.price.toFixed(2)}</strong>
            </div>
        `;
    });
    checkoutTotal.innerText = total.toFixed(2);
}

function finalizarPedido() {
    alert("Pedido finalizado com sucesso! 🎉");
    localStorage.removeItem("cart");
    window.location.href = "index.html";
}

carregarCheckout();

// Load products
document.addEventListener("DOMContentLoaded", () => {
    displayProducts();
});

// Add product
const form = document.getElementById("productForm");
if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault();

        let products = JSON.parse(localStorage.getItem("products")) || [];

        let product = {
            name: document.getElementById("name").value,
            price: document.getElementById("price").value,
            category: document.getElementById("category").value,
            image: document.getElementById("image").value
        };

        products.push(product);
        localStorage.setItem("products", JSON.stringify(products));

        alert("Product added successfully!");
        form.reset();
    });
}

// Display products
function displayProducts() {
    let grid = document.getElementById("productGrid");
    if (!grid) return;

    let products = JSON.parse(localStorage.getItem("products")) || [];

    grid.innerHTML = "";

    products.forEach(product => {
        grid.innerHTML += `
        <div class="product-card ${product.category}">
            <img src="${product.image}">
            <h3>${product.name}</h3>
            <p class="price">₦${product.price}</p>
            <a class="btn-whatsapp"
               href="https://wa.me/2348111585119?text=Hello%20I%20want%20to%20order%20${product.name}%20for%20₦${product.price}"
               target="_blank">
               Order on WhatsApp
            </a>
        </div>`;
    });
}

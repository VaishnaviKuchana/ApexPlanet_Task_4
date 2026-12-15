
const products = [
    {
        name: "Laptop",
        category: "electronics",
        price: 45000
    },
    {
        name: "Headphones",
        category: "electronics",
        price: 1500
    },
    {
        name: "T-Shirt",
        category: "clothing",
        price: 800
    },
    {
        name: "Jeans",
        category: "clothing",
        price: 1800
    },
    {
        name: "Watch",
        category: "accessories",
        price: 2500
    },
    {
        name: "Bag",
        category: "accessories",
        price: 1200
    }
];

const productContainer = document.getElementById("productContainer");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");

function displayProducts() {

    let filteredProducts = [...products];

    // Filter products by category
    const selectedCategory = categoryFilter.value;

    if (selectedCategory !== "all") {
        filteredProducts = filteredProducts.filter(function(product) {
            return product.category === selectedCategory;
        });
    }

    // Sort products by price
    const sortValue = sortFilter.value;

    if (sortValue === "low") {
        filteredProducts.sort(function(a, b) {
            return a.price - b.price;
        });
    } 
    else if (sortValue === "high") {
        filteredProducts.sort(function(a, b) {
            return b.price - a.price;
        });
    }

    // Display products
    productContainer.innerHTML = "";

    filteredProducts.forEach(function(product) {

        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <h3>${product.name}</h3>
            <p>Category: ${product.category}</p>
            <p class="price">₹${product.price}</p>
        `;

        productContainer.appendChild(card);
    });

    if (filteredProducts.length === 0) {
        productContainer.textContent = "No products found.";
    }
}

// Run when filters change
categoryFilter.addEventListener("change", displayProducts);
sortFilter.addEventListener("change", displayProducts);

// Display all products initially
displayProducts();

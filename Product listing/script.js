
/* ==========================================
   1. PRODUCT DATA
========================================== */

// Create an array containing all product details
const products = [

    // Electronics products
    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 2499,
        rating: 4.8,
        icon: "🎧"
    },

    {
        id: 2,
        name: "Smart Watch",
        category: "Electronics",
        price: 3999,
        rating: 4.6,
        icon: "⌚"
    },

    {
        id: 3,
        name: "Bluetooth Speaker",
        category: "Electronics",
        price: 1499,
        rating: 4.4,
        icon: "🔊"
    },


    // Fashion products
    {
        id: 4,
        name: "Casual Sneakers",
        category: "Fashion",
        price: 1899,
        rating: 4.7,
        icon: "👟"
    },

    {
        id: 5,
        name: "Classic Backpack",
        category: "Fashion",
        price: 999,
        rating: 4.2,
        icon: "🎒"
    },

    {
        id: 6,
        name: "Cotton T-Shirt",
        category: "Fashion",
        price: 499,
        rating: 4.1,
        icon: "👕"
    },


    // Home products
    {
        id: 7,
        name: "Desk Lamp",
        category: "Home",
        price: 799,
        rating: 4.5,
        icon: "💡"
    },

    {
        id: 8,
        name: "Coffee Mug Set",
        category: "Home",
        price: 599,
        rating: 4.3,
        icon: "☕"
    },

    {
        id: 9,
        name: "Cushion Set",
        category: "Home",
        price: 1299,
        rating: 4.0,
        icon: "🛋️"
    }

];


/* ==========================================
   2. GET HTML ELEMENTS
========================================== */

// Get category dropdown element
const categorySelect = document.getElementById("category");

// Get maximum price slider
const maxPrice = document.getElementById("maxPrice");

// Get price display element
const priceLabel = document.getElementById("priceLabel");

// Get sorting dropdown element
const sortSelect = document.getElementById("sort");

// Get product grid container
const productGrid = document.getElementById("products");


/* ==========================================
   3. RENDER PRODUCTS FUNCTION
========================================== */

// Function to filter, sort and display products
function renderProducts() {

    // Get selected category
    const category = categorySelect.value;

    // Convert selected maximum price into a number
    const limit = Number(maxPrice.value);


    // Filter products according to category and price
    let filtered = products.filter(product =>

        // Check category and maximum price
        (category === "all" || product.category === category)
        &&
        product.price <= limit

    );


    /* ======================================
       4. SORT PRODUCTS
    ====================================== */

    // Sort products from lowest to highest price
    if (sortSelect.value === "price-low") {

        filtered.sort((a, b) => a.price - b.price);

    }


    // Sort products from highest to lowest price
    if (sortSelect.value === "price-high") {

        filtered.sort((a, b) => b.price - a.price);

    }


    // Sort products according to highest rating
    if (sortSelect.value === "rating") {

        filtered.sort((a, b) => b.rating - a.rating);

    }


    /* ======================================
       5. DISPLAY PRODUCTS
    ====================================== */

    // Generate HTML for every filtered product
    productGrid.innerHTML = filtered.map(product => `

        <article class="product">

            <!-- Product icon -->
            <div class="product-art" aria-hidden="true">
                ${product.icon}
            </div>

            <!-- Product information -->
            <div class="product-info">

                <!-- Product category -->
                <span class="category">
                    ${product.category}
                </span>

                <!-- Product name -->
                <h2>
                    ${product.name}
                </h2>

                <!-- Product price and rating -->
                <div class="meta">

                    <!-- Product price -->
                    <span class="price">
                        ₹${product.price.toLocaleString("en-IN")}
                    </span>

                    <!-- Product rating -->
                    <span class="rating">
                        ★ ${product.rating.toFixed(1)}
                    </span>

                </div>

            </div>

        </article>

    `).join("");


    /* ======================================
       6. UPDATE PRODUCT COUNT
    ====================================== */

    // Display number of filtered products
    document.getElementById("resultCount").textContent =

        `Showing ${filtered.length} of ${products.length} products`;


    /* ======================================
       7. NO RESULTS MESSAGE
    ====================================== */

    // Show message if no products match filters
    document.getElementById("noResults").hidden =

        filtered.length !== 0;

}


/* ==========================================
   8. CATEGORY FILTER EVENT
========================================== */

// Run renderProducts when category changes
categorySelect.addEventListener("change", renderProducts);


/* ==========================================
   9. SORTING EVENT
========================================== */

// Run renderProducts when sorting option changes
sortSelect.addEventListener("change", renderProducts);


/* ==========================================
   10. PRICE RANGE EVENT
========================================== */

// Listen for price slider changes
maxPrice.addEventListener("input", () => {

    // Update selected price on the webpage
    priceLabel.textContent =

        `₹${Number(maxPrice.value).toLocaleString("en-IN")}`;

    // Display products according to selected price
    renderProducts();

});


/* ==========================================
   11. INITIALIZE PRODUCTS
========================================== */

// Display all products when webpage loads
renderProducts();

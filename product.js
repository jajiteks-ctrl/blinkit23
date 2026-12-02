

const allProducts = [

    { id: 11, name: "Fresh Apples", category: "Fruits", brand: "Farm Fresh", price: 180, discount: 10, stock: 120, rating: 4.8, image: "https://res.cloudinary.com/dxjkmsp0u/image/upload/v1795712085/c7f5a17f487f08e00565fbe77b4b995c_qiywzl.png", description: "Premium juicy Shimla apples.", unit: "1kg" },
    { id: 12, name: "Bananas", category: "Fruits", brand: "Farm Fresh", price: 60, discount: 5, stock: 150, rating: 4.7, image: "https://res.cloudinary.com/dxjkmsp0u/image/upload/v1795712337/da0e2db318bac14a0b82f0c1af13daf8_bwvsr4.png", description: "Naturally ripened fresh bananas.", unit: "6 pcs" },
    { id: 13, name: "Oranges", category: "Fruits", brand: "Fresh Valley", price: 120, discount: 15, stock: 100, rating: 4.6, image: "https://res.cloudinary.com/dxjkmsp0u/image/upload/v1795760234/5b509e459ea45b35d48f6d52c52796f4_ua49dc.png", description: "Sweet and juicy Nagpur oranges.", unit: "1kg" },
    { id: 14, name: "Mango", category: "Fruits", brand: "Organic Farms", price: 250, discount: 20, stock: 80, rating: 4.9, image: "https://res.cloudinary.com/dxjkmsp0u/image/upload/v1795762150/70c570c2ad3fbdb093281980847dd9ab_bacvc6.png", description: "Fresh Alphonso mangoes.", unit: "1kg" },
    { id: 15, name: "Watermelon", category: "Fruits", brand: "Farm Fresh", price: 70, discount: 8, stock: 50, rating: 4.5, image: "https://res.cloudinary.com/dxjkmsp0u/image/upload/v1795763129/1c1055372df8b9b7d5f6d642ff14f9b3_dk9uyh.png", description: "Sweet and refreshing watermelon.", unit: "1 pc" },
    { id: 16, name: "Papaya", category: "Fruits", brand: "Organic Farms", price: 65, discount: 10, stock: 60, rating: 4.6, image: "https://res.cloudinary.com/dxjkmsp0u/image/upload/v1795762772/b68836010961c69c52843100083d8301_akx1ov.png", description: "Fresh ripe papaya rich in vitamins.", unit: "1 pc" },
    { id: 17, name: "Pomegranate", category: "Fruits", brand: "Fresh Valley", price: 190, discount: 12, stock: 70, rating: 4.8, image: "https://res.cloudinary.com/dxjkmsp0u/image/upload/v1795763445/e73ea982e0ed30061980bf29d38a7cf5_hwis7a.png", description: "Fresh pomegranates with juicy seeds.", unit: "1kg" },
    { id: 18, name: "Pineapple", category: "Fruits", brand: "Farm Fresh", price: 90, discount: 5, stock: 45, rating: 4.7, image: "https://res.cloudinary.com/dxjkmsp0u/image/upload/v1795763071/18b2c5f13c88dd95673a799552782a93_ltdtwe.png", description: "Sweet tropical pineapple.", unit: "1 pc" },
    { id: 19, name: "Grapes", category: "Fruits", brand: "Fresh Valley", price: 110, discount: 10, stock: 85, rating: 4.8, image: "https://res.cloudinary.com/dxjkmsp0u/image/upload/v1795763072/99eacbbb1fe0f13a03893ba83f583ec2_h26548.png", description: "Seedless green grapes.", unit: "500g" },
    { id: 20, name: "Kiwi", category: "Fruits", brand: "Imported", price: 220, discount: 15, stock: 40, rating: 4.9, image: "https://res.cloudinary.com/dxjkmsp0u/image/upload/v1795763070/ccd17c18f0a8b3ca64bc25f3938e1d3a_vmscqh.png", description: "Premium imported kiwi fruits.", unit: "4 pcs" },

    // ---------- DAIRY ----------
    { id: 1, name: "Fresh Cow Milk", category: "Dairy", brand: "Amul", price: 65, discount: 10, stock: 120, rating: 4.8, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/4b3b0e9c-731c-45c9-bffa-fb75a4f59aeb.png", description: "Fresh and nutritious full cream cow milk.", unit: "1L" },
    { id: 2, name: "Toned Milk", category: "Dairy", brand: "Mother Dairy", price: 60, discount: 8, stock: 100, rating: 4.7, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/f2ea1eab-878c-4947-a678-35d1a696c9a4.png", description: "Healthy toned milk with low fat.", unit: "1L" },
    { id: 3, name: "Butter", category: "Dairy", brand: "Amul", price: 58, discount: 5, stock: 80, rating: 4.7, image: "./css/images/Firefly_RemoveBackground.png", description: "Creamy salted butter made from fresh milk.", unit: "100g" },
    { id: 4, name: "Cheddar Cheese", category: "Dairy", brand: "Britannia", price: 220, discount: 15, stock: 45, rating: 4.6, image: "https://res.cloudinary.com/dxjkmsp0u/image/upload/v1795711830/5c3575d56356fd39c4c74e2aa3660635_1_hofuj8.png", description: "Rich and creamy cheddar cheese slices.", unit: "200g" },
    { id: 5, name: "Greek Yogurt", category: "Dairy", brand: "Epigamia", price: 90, discount: 8, stock: 60, rating: 4.9, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/ae6f07a1-59ca-4ba3-b874-4124886a5d67.png", description: "Protein-rich thick Greek yogurt.", unit: "400g" },
    { id: 6, name: "Paneer", category: "Dairy", brand: "Mother Dairy", price: 120, discount: 10, stock: 75, rating: 4.8, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/7dfdc454-df2b-49bf-9c77-028ab6826ebc.png", description: "Soft and fresh cottage cheese.", unit: "200g" },
    { id: 7, name: "Fresh Cream", category: "Dairy", brand: "Amul", price: 75, discount: 5, stock: 55, rating: 4.5, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/847921f4-2548-45ba-89b1-8c0dbcbc5566.png", description: "Rich fresh cream for cooking and desserts.", unit: "250ml" },
    { id: 8, name: "Mozzarella Cheese", category: "Dairy", brand: "Go Cheese", price: 180, discount: 12, stock: 40, rating: 4.7, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/a9934250-8c84-4c9c-acef-be05b2d5f710.png", description: "Perfect mozzarella cheese for pizzas and pasta.", unit: "200g" },
    { id: 9, name: "Vanilla Ice Cream", category: "Dairy", brand: "Kwality Walls", price: 180, discount: 15, stock: 35, rating: 4.9, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/a93a8bfb-7a5e-477a-bbac-21e5aba9fba8.png", description: "Creamy vanilla ice cream made with real milk.", unit: "700ml" },
    { id: 10, name: "Chocolate Milk", category: "Dairy", brand: "Amul", price: 40, discount: 5, stock: 90, rating: 4.6, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/ae3dfc546aab4a1cba1e0b05c2ff7e55.png", description: "Ready-to-drink delicious chocolate milk.", unit: "200ml" },

    // ---------- FRUITS ----------

    // ---------- VEGETABLES ----------
    { id: 21, name: "Tomato", category: "Vegetables", brand: "Farm Fresh", price: 40, discount: 10, stock: 120, rating: 4.8, image: "https://res.cloudinary.com/dxjkmsp0u/image/upload/v1795763590/808dab2397a9d4406f834bf8bb7a7da9_luef5x.png", description: "Fresh farm tomatoes.", unit: "1kg" },
    { id: 22, name: "Potato", category: "Vegetables", brand: "Farm Fresh", price: 35, discount: 5, stock: 150, rating: 4.7, image: "https://res.cloudinary.com/dxjkmsp0u/image/upload/v1795764154/ab800606514472d8d58c300fa3b9ea7d_mmfiy4.png", description: "Premium quality potatoes.", unit: "1kg" },
    { id: 23, name: "Onion", category: "Vegetables", brand: "Fresh Harvest", price: 45, discount: 8, stock: 130, rating: 4.6, image: "https://res.cloudinary.com/dxjkmsp0u/image/upload/v1795764092/a8891e8d81947143f16e37b85878959c_bmpndb.png", description: "Fresh red onions.", unit: "1kg" },
    { id: 24, name: "Carrot", category: "Vegetables", brand: "Organic Farms", price: 60, discount: 12, stock: 90, rating: 4.8, image: "https://res.cloudinary.com/dxjkmsp0u/image/upload/v1795764091/8af7b5e63fc58d1e934d3918d7298bf7_dhnzuy.png", description: "Fresh organic carrots.", unit: "500g" },
    { id: 25, name: "Cauliflower", category: "Vegetables", brand: "Farm Fresh", price: 55, discount: 10, stock: 70, rating: 4.7, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/rc-upload-1777002425520-18.png", description: "Fresh white cauliflower.", unit: "1 pc" },
    { id: 26, name: "Cabbage", category: "Vegetables", brand: "Organic Farms", price: 45, discount: 5, stock: 80, rating: 4.6, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/af44ec08-3e9d-442e-8f7d-17ff2a2b260b.png", description: "Green fresh cabbage.", unit: "1 pc" },
    { id: 27, name: "Brinjal", category: "Vegetables", brand: "Farm Fresh", price: 50, discount: 10, stock: 95, rating: 4.5, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/rc-upload-1781149230337-648.png", description: "Fresh purple brinjals.", unit: "500g" },
    { id: 28, name: "Lady Finger", category: "Vegetables", brand: "Fresh Harvest", price: 48, discount: 8, stock: 100, rating: 4.7, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/4b43e61e-1f41-4cb1-9a8a-e7bd95a5eabd.png", description: "Tender fresh okra.", unit: "500g" },
    { id: 29, name: "Capsicum", category: "Vegetables", brand: "Organic Farms", price: 85, discount: 15, stock: 65, rating: 4.8, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/1c5b98f5-2afd-4290-8d82-c79bb76b0b72.png", description: "Fresh green capsicum.", unit: "500g" },
    { id: 30, name: "Spinach", category: "Vegetables", brand: "Farm Fresh", price: 30, discount: 5, stock: 110, rating: 4.9, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/27edc027-ff1a-45aa-a0f6-837d214bad78.png", description: "Fresh spinach leaves rich in iron.", unit: "250g" },

    // ---------- SNACKS ----------
    { id: 31, name: "Lay's Classic Chips", category: "Snacks", brand: "Lay's", price: 20, discount: 5, stock: 150, rating: 4.7, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/rc-upload-1776693405497-119.png", description: "Classic salted potato chips.", unit: "52g" },
    { id: 32, name: "Kurkure Masala Munch", category: "Snacks", brand: "Kurkure", price: 20, discount: 8, stock: 120, rating: 4.6, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/rc-upload-1780634830965-687.png", description: "Crunchy spicy corn puffs.", unit: "90g" },
    { id: 33, name: "Hide & Seek Biscuits", category: "Snacks", brand: "Parle", price: 40, discount: 10, stock: 100, rating: 4.8, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/rc-upload-1776829632782-4.png", description: "Chocolate chip cookies.", unit: "120g" },
    { id: 34, name: "Oreo Biscuits", category: "Snacks", brand: "Oreo", price: 35, discount: 5, stock: 130, rating: 4.9, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/rc-upload-1785296870947-403.png", description: "Chocolate cream biscuits.", unit: "120g" },
    { id: 35, name: "Good Day Cookies", category: "Snacks", brand: "Britannia", price: 45, discount: 12, stock: 110, rating: 4.7, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/rc-upload-1781597301116-38.png", description: "Crunchy butter cookies.", unit: "200g" },
    { id: 36, name: "Bingo Mad Angles", category: "Snacks", brand: "Bingo", price: 25, discount: 10, stock: 140, rating: 4.5, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/rc-upload-1777353225068-97.png", description: "Spicy triangle chips.", unit: "70g" },
    { id: 37, name: "Haldiram's Bhujia", category: "Snacks", brand: "Haldiram's", price: 60, discount: 15, stock: 90, rating: 4.8, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/rc-upload-1771214347138-909.png", description: "Traditional crispy bhujia.", unit: "200g" },
    { id: 38, name: "Uncle Chipps", category: "Snacks", brand: "Uncle Chipps", price: 20, discount: 5, stock: 150, rating: 4.6, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/rc-upload-1782185292662-113.png", description: "Classic potato chips.", unit: "50g" },
    { id: 39, name: "Doritos Nacho Cheese", category: "Snacks", brand: "Doritos", price: 50, discount: 10, stock: 80, rating: 4.9, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/rc-upload-1781075086335-71.png", description: "Crunchy nacho tortilla chips.", unit: "82g" },
    { id: 40, name: "Popcorn Butter", category: "Snacks", brand: "ACT II", price: 35, discount: 8, stock: 100, rating: 4.7, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/rc-upload-1773747390518-30.png", description: "Instant butter popcorn.", unit: "90g" },

    // ---------- BAKERY ----------
    { id: 41, name: "Brown Bread", category: "Bakery", brand: "Britannia", price: 45, discount: 10, stock: 120, rating: 4.7, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/32065c37-e052-45ea-9cc8-07b5a5f0889b.png", description: "Fresh and healthy brown bread.", unit: "400g" },
    { id: 42, name: "White Bread", category: "Bakery", brand: "Modern", price: 40, discount: 8, stock: 100, rating: 4.6, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/ca9da781-f580-4c1f-b2b9-3e6852dbd920.png", description: "Soft white sandwich bread.", unit: "400g" },
    { id: 43, name: "Burger Buns", category: "Bakery", brand: "Harvest Gold", price: 55, discount: 10, stock: 90, rating: 4.8, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/0569e091-3b20-4cc9-ba1c-b2bab3b9a12a.png", description: "Soft burger buns.", unit: "4 pcs" },
    { id: 44, name: "Hot Dog Buns", category: "Bakery", brand: "Harvest Gold", price: 60, discount: 12, stock: 80, rating: 4.7, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/rc-upload-1781861811153-432.png", description: "Fresh hot dog buns.", unit: "6 pcs" },
    { id: 45, name: "Chocolate Muffin", category: "Bakery", brand: "Monginis", price: 35, discount: 5, stock: 110, rating: 4.8, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/rc-upload-1781250417959-556.png", description: "Soft chocolate muffin.", unit: "1 pc" },
    { id: 46, name: "Vanilla Cupcake", category: "Bakery", brand: "Monginis", price: 40, discount: 10, stock: 95, rating: 4.7, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/7d796633-dccc-471d-a8e1-09ce67f4d2a0.png", description: "Fresh vanilla cupcake.", unit: "1 pc" },
    { id: 47, name: "Garlic Bread", category: "Bakery", brand: "Britannia", price: 85, discount: 15, stock: 70, rating: 4.9, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/rc-upload-1784177689105-65.png", description: "Crispy garlic bread loaf.", unit: "250g" },
    { id: 48, name: "Croissant", category: "Bakery", brand: "The Baker's Dozen", price: 75, discount: 10, stock: 60, rating: 4.8, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/rc-upload-1786342682033-824.png", description: "Flaky buttery croissant.", unit: "2 pcs" },
    { id: 49, name: "Donut", category: "Bakery", brand: "Mad Over Donuts", price: 65, discount: 5, stock: 85, rating: 4.7, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/rc-upload-1776922708633-339.png", description: "Chocolate glazed donut.", unit: "1 pc" },
    { id: 50, name: "Fruit Cake", category: "Bakery", brand: "Britannia", price: 180, discount: 20, stock: 50, rating: 4.9, image: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/rc-upload-1778041150974-1757.png", description: "Delicious fruit cake made with dry fruits.", unit: "500g" }
];

let checkLogin = localStorage.getItem("islogin")
let displayUser = JSON.parse(localStorage.getItem("user"))
let wleocmeE1 = document.getElementById("wleocme")


if (checkLogin !== "true"){
    window.location.href = "form.html"

}

if (displayUser && wleocmeE1){
    wleocmeE1.textContent = displayUser.usernameE1


}

function removeUser(){
    localStorage.removeItem("user")
    window.location.href = "form.html"
}


let ProductContainerE1 = document.getElementById("ProductContainer");


let cartContainerE1 = document.getElementById("cartContainer")
let getCart = JSON.parse(localStorage.getItem("getCart")) || []



function displayProducts(products) {

    if (!ProductContainerE1) {
        return;
    }

    ProductContainerE1.innerHTML = "";

    products.forEach((prod, index) => {

        ProductContainerE1.innerHTML += `
        
        <div class="main-prod">
        <div>
               <img 
                    src="${prod.image}" 
                    alt="${prod.name}" 
                    class="prod-image"
                >
            </div>
            <div class="product-card">
            
                <span class="category">
                    ${prod.category}
                </span>

                <button class="bookmark">♡</button>

               

                <div class="product-details">

                    <h2>${prod.name}</h2>

                    <p class="brand">${prod.brand}</p>

                    <div class="price-section">
                        <span class="price">₹${prod.price}</span>
                        <span class="discount">
                            ${prod.discount}% OFF
                        </span>
                    </div>

                    <p class="rating">
                        ⭐ ${prod.rating}
                    </p>

                    <p class="description">
                        ${prod.description}
                    </p>

                    <p class="unit">
                        ${prod.unit} | Stock: ${prod.stock}
                    </p>

                </div>

                <div class="product-number">
                    <img src ="https://thumbs.dreamstime.com/b/green-shopping-cart-isolated-white-30493378.jpg" class="add-cart" alt = "" onclick = "addToCart(${prod.id})"/>
                </div>
                 

            </div>

          

        </div>
        
        `;

    });

}

displayProducts(allProducts);



function addToCart(id) {

    let selectedCart = allProducts.find(item => item.id === id)
    if (!selectedCart) {
        return;
    }

    let existingCart = getCart.find(item => item.id === id)

    if (existingCart) {
        existingCart.quantity += 1
        localStorage.setItem("getCart", JSON.stringify(getCart))
        alert(`${existingCart.name}  quantity is increased!`)
        displayCart()
        return;



    }
    else {
        let newCart = {
            id: selectedCart.id,
            name: selectedCart.name,
            image: selectedCart.image,
            price: selectedCart.price,
            quantity: 1

        }
        getCart.push(newCart)
        localStorage.setItem("getCart", JSON.stringify(getCart))
        alert(`${selectedCart.name} added succesfully`)


    }

    displayCart()








}


function displayCategoryProducts(category) {
    const filterProduct = allProducts.filter(product => product.category === category)
    displayProducts(filterProduct);


}


function productIncrement(id) {

    let product = getCart.find(item => item.id === id)

    if (product) {
        product.quantity += 1

    }
    localStorage.setItem("getCart", JSON.stringify(getCart))
    displayCart()

}

function productDecrement(id) {
    let product = getCart.find(item => item.id === id)

    if (!product) {
        return
    }
    product.quantity -= 1

    if (product.quantity === 0) {
        getCart = getCart.filter(item => item.id !== id)
        localStorage.setItem("getCart", JSON.stringify(getCart))


    }


    displayCart()
}


function removeCart(id) {
    getCart = getCart.filter(item => item.id !== id)
    localStorage.setItem("getCart", JSON.stringify(getCart))
    displayCart()


}

function displayCart() {


    cartContainerE1.innerHTML = ""

    getCart.forEach((prod) => {
        cartContainerE1.innerHTML += `

        <div>
        <h3>${prod.name}</h3>
        <img src = ${prod.image} class = "cart-image"/>
        <p>price : ${prod.price}</p>
         <p>quantity : ${prod.quantity}</p>
        <p>${prod.quantity * prod.price}</p>

        <button onclick = "productIncrement(${prod.id})">+</button>
        <button onclick = "productDecrement(${prod.id})">-</button>
         <button onclick = "removeCart(${prod.id})">Delete</button>
        </div>
        
        `
    })

    let grandTotal = getCart.reduce((total, prod) => {
        return total + (prod.quantity * prod.price)
    }, 0)

    cartContainerE1.innerHTML += `

<h1> Grand Total : ${grandTotal}</h1>

<button onclick = "placeYourOrder()">Order Placed</button>

`

}

displayCart()


function placeYourOrder(){
    if (getCart.length === 0 ){
        alert("your cart is empty")
        window.location.href = "products.html"
        return
    }
    else {
        alert("order placed succesfully")
        localStorage.removeItem("getCart")
        window.location.href = "products.html"
    }
}



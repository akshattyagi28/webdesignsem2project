let cartCount = 0;

function addToCart(productName){

    cartCount++;

    document.getElementById("cart-count").innerText = cartCount;

    alert(productName + " added to cart!");
}

function removeFromCart(productName){

    if(cartCount > 0){

        cartCount--;

        document.getElementById("cart-count").innerText = cartCount;

        alert(productName + " removed from cart!");
    }
    else{
        alert("Cart is already empty!");
    }
}

function showDetails(name, price, description){

    document.getElementById("product-name").innerText = name;

    document.getElementById("product-price").innerText = price;

    document.getElementById("product-description").innerText = description;

    document.getElementById("details-box").style.display = "block";
}

function searchProduct(){

    let input = document.getElementById("searchInput").value.toUpperCase();

    let products = document.getElementsByClassName("product");

    for(let i=0;i<products.length;i++){

        let title = products[i]
        .getElementsByTagName("h3")[0];

        if(title.innerText.toUpperCase().indexOf(input) > -1){

            products[i].style.display = "";

        }
        else{

            products[i].style.display = "none";
        }
    }
}
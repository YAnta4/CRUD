let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let createBtn = document.getElementById('create');

// Price calculating

function priceCalc(){
    if (price.value != ''){
        let result = (+price.value + +taxes.value + +ads.value) - discount.value;
        total.innerHTML = result;
        total.style.backgroundColor = 'green'
    }else{
        total.innerHTML = ''
        total.style.backgroundColor = '#973939'
    }
}

// Create Product

let products;
if (localStorage.productData != null){
    products = JSON.parse(localStorage.productData)
}else{
    products = []
}


createBtn.onclick = function () {
    let productData = {
        title: title.value,
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        count: count.value,
        category: category.value
    }
    products.push(productData);
    localStorage.productData = JSON.stringify(products)
    clear()
}


// Clearing inputs after create

function clear() {
        title.value = ''
        price.value = ''
        taxes.value = ''
        ads.value = ''
        discount.value = ''
        total.innerHTML = ''
        count.value = ''
        category.value = ''
}
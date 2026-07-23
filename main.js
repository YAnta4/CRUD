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
        total.style.backgroundColor = 'green';
    }else{
        total.innerHTML = '';
        total.style.backgroundColor = '#973939';
    }
}

// Create Product

let products;
if (localStorage.productData != null){
    products = JSON.parse(localStorage.productData);
}else{
    products = [];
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
    };
    products.push(productData);
    localStorage.productData = JSON.stringify(products);
    // total.style.background = '#973939'
    clear();
    readData();
}


// Clearing inputs after create

function clear() {
        title.value = '';
        price.value = '';
        taxes.value = '';
        ads.value = '';
        discount.value = '';
        total.innerHTML = '';
        count.value = '';
        category.value = '';
}

// Read Operation

function readData() {
    let table = ' ';
    for (let i = 0; i < products.length; i++) {
        table += 
        `<tr>
            <td>${i + 1}</td>
            <td>${products[i].title}</td>
            <td>${products[i].price}</td>
            <td>${products[i].taxes}</td>
            <td>${products[i].ads}</td>
            <td>${products[i].discount}</td>
            <td>${products[i].total}</td>
            <td>${products[i].category}</td>
            <td><button>update</button></td>
            <td><button onclick="deleteSngl(${i})">delete</button></td>
         </tr>`;
    }
    document.getElementById('tbody').innerHTML = table;
    let delAllBlock = document.getElementById('delAllBlock')
    if (products.length > 0) {
        delAllBlock.innerHTML = `
        <button onclick="deleteAll()">Delete All (${products.length})</button>
        `
        delAllBlock.style.margin = '20px 0'
    }else{
        delAllBlock.innerHTML = ''
    }
}
readData();

// Delete product function

function deleteSngl(i){
    products.splice(i, 1)
    localStorage.productData = JSON.stringify(products)
    readData()
}

// Delete All Function

function deleteAll(){
    localStorage.removeItem(products)
    products.splice(0)
    readData()
}
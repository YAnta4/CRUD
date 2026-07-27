let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let createBtn = document.getElementById('create');

let mode = 'create';
let index;

// Price calculating

function priceCalc(){
    if (price.value != ''){
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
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
        title: title.value.toLowerCase(),
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        count: count.value,
        category: category.value.toLowerCase()
    };
    
    
    // clean data code and count are here 👇
   
    if (title.value != '' && price.value != '' && category.value != '' && productData.count < 100) {
        if (mode === 'create') {
            if (productData.count > 1) {
                for (let i = 0; i < productData.count; i++) {
                    products.push(productData);
                }
            } else {
                    products.push(productData);
                }
        }else{
            products[index] = productData
            mode = 'create'
            count.style.display = 'block'
            createBtn.innerHTML = 'Create'
        }
        clear();
    }
    
    
    
    
    
    
    localStorage.productData = JSON.stringify(products);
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

        priceCalc()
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
            <td><button onclick="updateData(${i})">update</button></td>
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
    localStorage.clear()
    products.splice(0)
    readData()
}

// count

// wrote on create button onclick



// Update function

function updateData(i) {
    title.value = products[i].title;
    price.value = products[i].price;
    taxes.value = products[i].taxes;
    ads.value = products[i].ads;
    discount.value = products[i].discount;
    priceCalc();
    
    category.value = products[i].category;
    createBtn.innerHTML = 'Update';
    count.style.display = 'none';
    
    mode = 'update';
    index = i;
    
    scroll({
        top:0,
        behavior: 'smooth'
    })
}


// search

let searchMode = 'title';

function getSearchMode(id){
    let search = document.getElementById('searchBlock')
    
    if (id === 'search-title') {
        searchMode = 'title'
    } else {
        searchMode = 'category'
    }
    
    search.value = ''
    search.focus()
    search.placeholder = 'Search by ' + searchMode
    readData()
}

function searchData(value) {
    
    let table = '';
    
    for (let i = 0; i < products.length; i++){
    
    if (searchMode == 'title') {
            if (products[i].title.includes(value.toLowerCase())) {
                table += `
                <tr>
                <td>${i + 1}</td>
                <td>${products[i].title}</td>
                <td>${products[i].price}</td>
                <td>${products[i].taxes}</td>
                <td>${products[i].ads}</td>
                <td>${products[i].discount}</td>
                <td>${products[i].total}</td>
                <td>${products[i].category}</td>
                <td><button onclick="updateData(${i})">update</button></td>
                <td><button onclick="deleteSngl(${i})">delete</button></td>
                </tr>`
            }
    }
            else {
            if (products[i].category.includes(value.toLowerCase())) {
                table += `
                <tr>
                <td>${i + 1}</td>
                <td>${products[i].title}</td>
                <td>${products[i].price}</td>
                <td>${products[i].taxes}</td>
                <td>${products[i].ads}</td>
                <td>${products[i].discount}</td>
                <td>${products[i].total}</td>
                <td>${products[i].category}</td>
                <td><button onclick="updateData(${i})">update</button></td>
                <td><button onclick="deleteSngl(${i})">delete</button></td>
                </tr>`
            }
    }
    
    } 
    
    document.getElementById('tbody').innerHTML = table;
}


// clean code

// the if condition for clean data wrote on create button onclick
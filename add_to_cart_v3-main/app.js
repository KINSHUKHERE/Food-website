let listProductHTML = document.querySelector('.listProduct');
let listCartHTML = document.querySelector('.listCart');
let iconCart = document.querySelector('.icon-cart');
let iconCartSpan = document.querySelector('.icon-cart span');
let body = document.querySelector('body');
let closeCart = document.querySelector('.close');
let products = [];
let cart = [];


iconCart.addEventListener('click', () => {
    body.classList.toggle('showCart');
})
closeCart.addEventListener('click', () => {
    body.classList.toggle('showCart');
})

    const addDataToHTML = () => {
    // remove datas default from HTML

        // add new datas
        if(products.length > 0) // if has data
        {
            products.forEach(product => {
                let newProduct = document.createElement('div');
                newProduct.dataset.id = product.id;
                newProduct.className = "item bg-white p-6 rounded-3xl shadow-sm border border-slate-100/50 flex flex-col items-center justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-1";
                newProduct.innerHTML = 
                `<img src="${product.image}" alt="${product.name}" class="w-36 h-36 object-contain mb-4 drop-shadow-xl hover:scale-105 transition-transform duration-300">
                <h2 class="font-fancy font-semibold text-brand-textDark text-sm md:text-base mb-2">${product.name}</h2>
                <div class="price text-brand-orange font-fancy font-bold text-lg mb-4">₹${product.price}</div>
                <button class="addCart bg-brand-orange hover:bg-brand-hoverOrange text-white font-fancy font-semibold px-6 py-2.5 rounded-full transition-all duration-300 shadow-sm w-full">Add To Cart</button>`;
                listProductHTML.appendChild(newProduct);
            });
        }
    }
    listProductHTML.addEventListener('click', (event) => {
        let positionClick = event.target;
        if(positionClick.classList.contains('addCart')){
            let id_product = positionClick.parentElement.dataset.id;
            addToCart(id_product);
        }
    })
const addToCart = (product_id) => {
    let positionThisProductInCart = cart.findIndex((value) => value.product_id == product_id);
    if(cart.length <= 0){
        cart = [{
            product_id: product_id,
            quantity: 1
        }];
    }else if(positionThisProductInCart < 0){
        cart.push({
            product_id: product_id,
            quantity: 1
        });
    }else{
        cart[positionThisProductInCart].quantity = cart[positionThisProductInCart].quantity + 1;
    }
    addCartToHTML();
    addCartToMemory();
}
const addCartToMemory = () => {
    localStorage.setItem('cart', JSON.stringify(cart));
}
const addCartToHTML = () => {
    listCartHTML.innerHTML = '';
    let totalQuantity = 0;
    if(cart.length > 0){
        cart.forEach(item => {
            totalQuantity = totalQuantity +  item.quantity;
            let newItem = document.createElement('div');
            newItem.className = "item grid grid-cols-[60px_1fr_60px_70px] gap-2 items-center bg-slate-800/40 p-3 rounded-2xl border border-slate-800/60 mb-3 transition-all";
            newItem.dataset.id = item.product_id;

            let positionProduct = products.findIndex((value) => value.id == item.product_id);
            let info = products[positionProduct];
            listCartHTML.appendChild(newItem);
            newItem.innerHTML = `
            <div class="image w-12 h-12 bg-slate-800/60 rounded-xl p-1.5 flex items-center justify-center">
                    <img src="${info.image}" class="w-10 h-10 object-contain">
                </div>
                <div class="name text-slate-100 font-fancy font-medium text-xs md:text-sm truncate pl-1">
                ${info.name}
                </div>
                <div class="totalPrice text-brand-orange font-fancy font-semibold text-xs md:text-sm text-right pr-1">₹${info.price * item.quantity}</div>
                <div class="quantity flex items-center justify-between bg-slate-800 rounded-full p-1 border border-slate-700">
                    <span class="minus cursor-pointer w-5 h-5 flex items-center justify-center rounded-full text-slate-400 hover:bg-slate-700 hover:text-white transition-all text-[10px] font-bold">&lt;</span>
                    <span class="text-white font-medium text-xs px-1">${item.quantity}</span>
                    <span class="plus cursor-pointer w-5 h-5 flex items-center justify-center rounded-full text-slate-400 hover:bg-slate-700 hover:text-white transition-all text-[10px] font-bold">&gt;</span>
                </div>
            `;
        })
    }
    iconCartSpan.innerText = totalQuantity;
}

listCartHTML.addEventListener('click', (event) => {
    let positionClick = event.target;
    if(positionClick.classList.contains('minus') || positionClick.classList.contains('plus')){
        let product_id = positionClick.parentElement.parentElement.dataset.id;
        let type = 'minus';
        if(positionClick.classList.contains('plus')){
            type = 'plus';
        }
        changeQuantityCart(product_id, type);
    }
})
const changeQuantityCart = (product_id, type) => {
    let positionItemInCart = cart.findIndex((value) => value.product_id == product_id);
    if(positionItemInCart >= 0){
        let info = cart[positionItemInCart];
        switch (type) {
            case 'plus':
                cart[positionItemInCart].quantity = cart[positionItemInCart].quantity + 1;
                break;
        
            default:
                let changeQuantity = cart[positionItemInCart].quantity - 1;
                if (changeQuantity > 0) {
                    cart[positionItemInCart].quantity = changeQuantity;
                }else{
                    cart.splice(positionItemInCart, 1);
                }
                break;
        }
    }
    addCartToHTML();
    addCartToMemory();
}

const initApp = () => {
    // get data product
    fetch('products.json')
    .then(response => response.json())
    .then(data => {
        products = data;
        addDataToHTML();

        // get data cart from memory
        if(localStorage.getItem('cart')){
            cart = JSON.parse(localStorage.getItem('cart'));
            addCartToHTML();
        }
    })
}
initApp();
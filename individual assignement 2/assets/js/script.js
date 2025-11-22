<!-- Name: Derron Bernard | ID: 2403240 -->
let cart = JSON.parse(localStorage.getItem('cart') || '[]');

function addToCart(name, price){
    cart.push({name, price});
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(name + " added to cart.");
}

function loadCart(){
    const body = document.getElementById('cartTableBody');
    const totalEl = document.getElementById('cartTotal');
    if(!body || !totalEl) return;
    body.innerHTML = "";
    let total = 0;
    cart.forEach(item=>{
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${item.name}</td><td>$${item.price}</td>`;
        body.appendChild(tr);
        total += item.price;
    });
    totalEl.textContent = "Total: $" + total;
}

function loadCheckout(){
    const list = document.getElementById('checkoutItems');
    const totalEl = document.getElementById('checkoutTotal');
    if(!list || !totalEl) return;
    list.innerHTML = "";
    let total = 0;
    cart.forEach(item=>{
        const li = document.createElement('li');
        li.textContent = item.name + " - $" + item.price;
        list.appendChild(li);
        total += item.price;
    });
    totalEl.textContent = "Total: $" + total;
}

function clearCart(){
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
}

function generateInvoice(){
    const name = document.getElementById('custName').value;
    const email = document.getElementById('custEmail').value;
    localStorage.setItem('invoice_name', name);
    localStorage.setItem('invoice_email', email);
    localStorage.setItem('invoice_cart', JSON.stringify(cart));
    window.location.href = 'invoice.html';
}

function loadInvoice(){
    const box = document.getElementById('invoiceBox');
    if(!box) return;
    const name = localStorage.getItem('invoice_name') || '';
    const email = localStorage.getItem('invoice_email') || '';
    const items = JSON.parse(localStorage.getItem('invoice_cart') || '[]');
    let total = 0;
    let listHtml = "<ul>";
    items.forEach(i=>{
        listHtml += `<li>${i.name} - $${i.price}</li>`;
        total += i.price;
    });
    listHtml += "</ul>";
    box.innerHTML = `<p><strong>Name:</strong> ${name}</p>
                     <p><strong>Email:</strong> ${email}</p>
                     <h3>Items</h3>${listHtml}
                     <p><strong>Total:</strong> $${total}</p>`;
}

window.onload = function(){
    loadCart();
    loadCheckout();
    loadInvoice();
};

const cartItems = document.getElementById("cartItems");
const subtotalEl = document.getElementById("subtotal");
const taxEl = document.getElementById("tax");
const totalEl = document.getElementById("total");

let cart = [
  {
    id:1,
    name:"Burger Deluxe",
    price:12,
    quantity:1,
    image:"https://images.unsplash.com/photo-1550547660-d9450f859349"
  }
];

function renderCart(){
  cartItems.innerHTML="";

  cart.forEach(item=>{
    cartItems.innerHTML+=`
      <div class="cart-item">
        <div class="item-info">
          <img src="${item.image}">
          <div>
            <h4>${item.name}</h4>
            <p>$${item.price}</p>
          </div>
        </div>

        <div class="quantity">
          <button onclick="changeQty(${item.id},-1)">-</button>
          <span>${item.quantity}</span>
          <button onclick="changeQty(${item.id},1)">+</button>
        </div>

        <button class="remove" onclick="removeItem(${item.id})">Remove</button>
      </div>
    `;
  });

  updateTotal();
}

function changeQty(id,change){
  cart = cart.map(item=>{
    if(item.id===id){
      item.quantity += change;
      if(item.quantity<1) item.quantity=1;
    }
    return item;
  });
  renderCart();
}

function removeItem(id){
  cart = cart.filter(item=>item.id!==id);
  renderCart();
}

function updateTotal(){
  let subtotal = cart.reduce((acc,item)=>acc+item.price*item.quantity,0);
  let tax = subtotal*0.1;
  let total = subtotal + tax + 3.99;

  subtotalEl.textContent = "$"+subtotal.toFixed(2);
  taxEl.textContent = "$"+tax.toFixed(2);
  totalEl.textContent = "$"+total.toFixed(2);
}

renderCart();

const products = [
  { id: 1, name: 'Laddu box', price: 180, emoji: '🟠' },
  { id: 2, name: 'Milk peda', price: 220, emoji: '🥛' },
  { id: 3, name: 'Coconut barfi', price: 200, emoji: '🥥' },
  { id: 4, name: 'Cashew katli', price: 450, emoji: '💎' },
  { id: 5, name: 'Jalebi pack', price: 120, emoji: '🥨' },
  { id: 6, name: 'Gulab jamun', price: 160, emoji: '🍯' }
];

const cart = {}; // { productId: quantity }
const $ = id => document.getElementById(id);
const rupees = n => '₹' + n.toLocaleString('en-IN');

// Render the catalog from the JS objects
$('products').innerHTML = products.map(p => `
  <article class="product">
    <div class="emoji" aria-hidden="true">${p.emoji}</div>
    <h2>${p.name}</h2>
    <p>${rupees(p.price)}</p>
    <button type="button" data-id="${p.id}" data-change="1">Add to cart</button>
  </article>`).join('');

function renderCart() {
  let count = 0;
  let total = 0;

  $('items').innerHTML = Object.entries(cart).map(([id, qty]) => {
    const p = products.find(item => item.id === Number(id));
    count += qty;
    total += p.price * qty;
    return `<li>
      <span>${p.name}</span>
      <button type="button" data-id="${id}" data-change="-1" aria-label="Remove one ${p.name}">−</button>
      <span>${qty}</span>
      <button type="button" data-id="${id}" data-change="1" aria-label="Add one ${p.name}">+</button>
      <span>${rupees(p.price * qty)}</span>
    </li>`;
  }).join('') || '<li>Your cart is empty. Add a sweet to begin.</li>';

  $('count').textContent = count;
  $('total').textContent = rupees(total);
  $('order').disabled = count === 0;
}

// One click listener handles every add and remove button
document.addEventListener('click', event => {
  const { id, change } = event.target.dataset;
  if (!id) return;

  cart[id] = (cart[id] || 0) + Number(change);
  if (cart[id] <= 0) delete cart[id];
  $('note').textContent = '';
  renderCart();
});

$('open-cart').addEventListener('click', () => $('cart').showModal());
$('close').addEventListener('click', () => $('cart').close());

$('order').addEventListener('click', () => {
  Object.keys(cart).forEach(id => delete cart[id]);
  renderCart();
  $('note').textContent = 'Demo order placed. No payment was taken.';
});

renderCart();

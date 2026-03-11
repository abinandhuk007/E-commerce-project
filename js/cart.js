/**
 * LUXE E-commerce - Cart Module
 * Handles Cart State, Persistence, calculations, and Checkout logic.
 */

const Cart = (() => {
  const CART_KEY = 'luxe_cart';
  let cart = [];

  // --- Core Methods ---

  function init() {
    cart = getCart();
    updateCartCount();

    // Page specific initialization
    if (document.getElementById('cart-items-container')) {
      renderCartPage();
    }

    if (document.getElementById('checkout-form')) {
      initCheckout();
    }

    // Attach global functions for inline HTML calls (legacy support)
    window.removeFromCart = removeFromCart;
    window.updateQuantity = updateQuantity;
  }

  function getCart() {
    try {
      const stored = localStorage.getItem(CART_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error('Error parsing cart data', e);
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
      updateCartCount();
    } catch (e) {
      console.error('Error saving cart data', e);
      showToast('Failed to save cart.', 'error');
    }
  }

  function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    const badges = document.querySelectorAll('.cart-count-badge');
    badges.forEach(badge => {
      badge.innerText = totalItems;
      badge.style.display = totalItems > 0 ? 'flex' : 'none';
    });
  }

  function addToCart(product) {
    cart = getCart(); // Refresh
    const existingItemIndex = cart.findIndex(item => item.id === product.id);

    if (existingItemIndex > -1) {
      cart[existingItemIndex].quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    showToast('Item added to bag');

    // If on cart page, re-render
    if (document.getElementById('cart-items-container')) {
      renderCartPage();
    }
  }

  function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    renderCartPage(); // Assume we are on cart page if calling this
    showToast('Item removed');
  }

  function updateQuantity(index, change) {
    if (cart[index].quantity + change > 0) {
      cart[index].quantity += change;
    } else {
      if (confirm('Remove this item?')) {
        cart.splice(index, 1);
        showToast('Item removed');
      }
    }
    saveCart();
    renderCartPage();
  }

  // --- UI Rendering ---

  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    const bgColor = type === 'error' ? 'bg-red-500' : 'bg-slate-900';
    toast.className = `fixed bottom-4 right-4 px-6 py-3 rounded-lg shadow-xl ${bgColor} text-white transform transition-all duration-300 translate-y-20 opacity-0 z-[100] flex items-center gap-2`;
    toast.innerHTML = `<span class="font-bold text-sm">${message}</span>`;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.remove('translate-y-20', 'opacity-0');
    });

    setTimeout(() => {
      toast.classList.add('translate-y-20', 'opacity-0');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  function renderCartPage() {
    const container = document.getElementById('cart-items-container');
    const totalEl = document.getElementById('cart-total');
    if (!container) return;

    container.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
      container.innerHTML = `
                <div class="text-center py-12">
                    <span class="material-symbols-outlined text-6xl text-gray-200 mb-4">shopping_bag</span>
                    <p class="text-gray-500 font-medium text-lg">Your bag is empty.</p>
                    <a href="products.html" class="inline-block mt-4 text-primary font-bold hover:underline">Start Shopping</a>
                </div>
            `;
      // Disable Checkout
      const checkoutBtns = document.querySelectorAll('button[onclick*="checkout.html"]');
      checkoutBtns.forEach(btn => {
        btn.disabled = true;
        btn.classList.add('opacity-50', 'cursor-not-allowed');
        btn.onclick = (e) => e.preventDefault();
      });
    } else {
      // Enable Checkout
      const checkoutBtns = document.querySelectorAll('button[onclick*="checkout.html"]');
      checkoutBtns.forEach(btn => {
        btn.disabled = false;
        btn.classList.remove('opacity-50', 'cursor-not-allowed');
        btn.onclick = () => window.location.href = 'checkout.html';
      });

      cart.forEach((item, index) => {
        total += item.price * item.quantity;
        container.innerHTML += `
                    <div class="group flex flex-col sm:flex-row gap-6 p-4 rounded-xl hover:bg-white transition-all border-b border-gray-100 last:border-0">
                        <div class="w-full sm:w-40 aspect-[3/4] rounded-lg overflow-hidden bg-gray-100">
                             <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
                        </div>
                        <div class="flex-1 flex flex-col justify-between py-1">
                            <div class="flex justify-between items-start">
                                <div>
                                    <h3 class="text-lg font-bold text-gray-900 mb-1">${item.name}</h3>
                                    <p class="text-xl font-bold">$${item.price.toFixed(2)}</p>
                                </div>
                            </div>
                             <div class="flex items-center justify-between mt-6">
                                <div class="flex items-center border border-gray-200 rounded-full p-1 bg-white shadow-sm">
                                    <button onclick="updateQuantity(${index}, -1)" class="size-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
                                        <span class="material-symbols-outlined text-sm">remove</span>
                                    </button>
                                    <span class="w-10 text-center font-bold">${item.quantity}</span>
                                    <button onclick="updateQuantity(${index}, 1)" class="size-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
                                        <span class="material-symbols-outlined text-sm">add</span>
                                    </button>
                                </div>
                                <button onclick="removeFromCart(${index})" class="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-red-500 transition-colors uppercase tracking-widest">
                                    <span class="material-symbols-outlined text-lg">delete</span>
                                </button>
                            </div>
                        </div>
                    </div>
                `;
      });
    }

    if (totalEl) totalEl.innerText = `$${(total * 1.08).toFixed(2)}`; // Including Tax
  }

  function initCheckout() {
    if (cart.length === 0) {
      window.location.href = 'products.html';
      return;
    }

    // Render Summary
    const summaryContainer = document.querySelector('.max-h-\\[300px\\]');
    if (summaryContainer) {
      summaryContainer.innerHTML = '';
      let subtotal = 0;
      cart.forEach(item => {
        subtotal += item.price * item.quantity;
        summaryContainer.innerHTML += `
                  <div class="flex gap-4">
                    <div class="w-16 h-16 rounded-lg bg-gray-100 flex-shrink-0 overflow-hidden">
                      <img class="w-full h-full object-cover" src="${item.image}" alt="${item.name}" />
                    </div>
                    <div class="flex-1 min-w-0">
                      <p class="text-sm font-bold truncate">${item.name}</p>
                      <div class="flex justify-between items-center mt-1">
                        <span class="text-sm font-semibold">$${(item.price * item.quantity).toFixed(2)}</span>
                        <span class="text-xs text-gray-400">Qty: ${item.quantity}</span>
                      </div>
                    </div>
                  </div>
                `;
      });

      // Update Totals
      const tax = subtotal * 0.08;
      const total = subtotal + tax;
      const totalParams = document.querySelectorAll('.text-2xl.font-extrabold');
      if (totalParams.length > 0) totalParams[0].innerText = `$${total.toFixed(2)}`;
    }

    const form = document.getElementById('checkout-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        // Simple validation
        const required = form.querySelectorAll('[required]');
        let valid = true;
        required.forEach(field => {
          if (!field.value.trim()) {
            valid = false;
            field.classList.add('border-red-500');
          } else {
            field.classList.remove('border-red-500');
          }
        });

        if (valid) {
          const btn = form.querySelector('button[type="submit"]');
          const originalText = btn.innerHTML;
          btn.disabled = true;
          btn.innerHTML = 'Processing...';

          setTimeout(() => {
            cart = [];
            saveCart();
            window.location.href = 'index.html';
          }, 2000);
        } else {
          showToast('Please fill all fields', 'error');
        }
      });
    }
  }

  return {
    init,
    addToCart,
    showToast
  };
})();

document.addEventListener('DOMContentLoaded', Cart.init);

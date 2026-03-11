/**
 * LUXE E-commerce - Main Module
 * Handles Product Data, Listing Rendering, Detail View Routing, and Filtering.
 */

const Main = (() => {
  // --- Data ---
  const products = [
    {
      id: 'classic-trench-coat',
      name: 'Classic Trench Coat',
      price: 895.00,
      category: 'Coats & Jackets',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZ-jrWiNlej_7EcDAHkYEarIfC9d39ATCccMkTRKRwUhMQHZ6FWs18QQA0U-VPc15PB1LEXSOw2T1cMwvZc5ayuTn5QBt7sQARu03qCzFJb_8Xbdwww35KNXLCp35Cn7kGuWRcIw4dJjQI8sz_AxgHSb_hVubTKczWtvue7f8kam-sDO49vBfYlCRWmLPkM6gRtuIz8gwcABqsHDqf8-8NOgT6BvgUd9UPVZahwbaFV1_jnrl08hxcl8sd8o1yjSJMilcUwTU0GI8',
      description: 'A timeless beige trench coat featuring a double-breasted front, belted waist, and storm shield. Crafted from water-resistant cotton gabardine.'
    },
    {
      id: 'italian-leather-tote',
      name: 'Italian Leather Tote',
      price: 1250.00,
      category: 'Bags & Luggage',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCn4zoJHPafgpaxHjiPCPnjcY_1ttcce0eFWbVr5_y3hmIg_zzDiFGTlzzAruXi5galepsDl0Uh2HAxPyyxMLujOujq4TVZc6ZR0G83MLifTnIPo7HIF8AcZKVgF4cbcmJWFv5ofvdqjy5BO5UvzvCRWhxZnBCE_BLV7IVuaIWblpiblD_HQw4lHIzOAveiISGHomMzH1b7c2T_XeewVpOoPSmpitF17xtEeXCt11HKi-tHV--jFBGfNSvpzZfmiUb6N7Z4W_kQzGg',
      description: 'Handcrafted in Florence, this premium brown leather tote features a spacious interior, gold-tone hardware, and a durable structure perfect for daily elegance.'
    },
    {
      id: 'midnight-quartz-watch',
      name: 'Midnight Quartz Watch',
      price: 450.00,
      category: 'Watches',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxihk-4V3PJ-2RfwEOHOpDq_2HKVP1ute0_AcMttrqhMreQwViN_-UsEinyWs8RcA2VS2j9JehQNw-jbl2Ul60CkhmsxIoIHiyV6IbAGDH4NXf2P0Bcc9BKTH1FzydPVPonlYs0nmUf-pJdNBdUfVNCUdP9VMJY2nkZGWSDp8G-LFbKyKrhXp0tHBk0XaYgLWAdKvjGMOF9gnZ7xnjeCAObIsmxjHges2Lwof9LSckpZvQzE2mrdqkBuWI0-eFTFQsu_StJ0FaY6A',
      description: 'A minimalist masterpiece with a gold-tone case, white dial, and a premium leather strap. Precision quartz movement ensures you are always on time.'
    },
    {
      id: 'silk-button-down',
      name: 'Silk Button-Down',
      price: 180.00,
      category: 'Shirts',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxN1kjsvqGpErxmyHDH3Oei8poB3Xk3OztlRuc3FFkonukbis9TaGT6diCAgMCkxOZc9ZEDq9ahoxFM5Gn2kM7ZNr4NX-o30VK3uNtwVOQhnP9ckGAQxz3_lI-NZqlMYFRBae_y0x2pspsB7PeVeqYhFa4O8IXA_dW4ELNfXl6c-Fa33HRHXVBuaf2AC73kW0mGH-y1lADfJ42aMYJLMwDANmPlzSqJ3RWcvgYwefa8CFl8pHHe11XhT7IMvOw0RECUaLd5MBdOco',
      description: 'Luxuriously soft white silk shirt with a relaxed fit. Perfect for layering or wearing solo for a breezy, sophisticated look.'
    },
    {
      id: 'modern-moto-jacket',
      name: 'Modern Moto Jacket',
      price: 1100.00,
      category: 'Coats & Jackets',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuClb3wMuqWgiVnmypTvQYSCzk9EmDNxvQOQUsUgF3f-WUXGH_Qc4wtR7VVoI0lUhnXQp2ZOUBiEZsoGqcgU_Fsxl0ETC86koiH0JtZSxC8xTaC8u1gKVNx0yRUpPS3LysmcXBAi1DEMvs2ddK8aa0qnRcKeIaXwUgeDGBUCHMGLMWnzhcaNyo3lhulx7W2qLyoZrksU349vijgX_pCNLPCou_nRh4b8JW-kTcPO8w16jjurvzIENpyj6JZ7etdVOzlT3hRAmkf3YY4',
      description: 'Edgy yet refined, this black leather moto jacket features asymmetrical zip closure and silver hardware. A staple for the modern wardrobe.'
    },
    {
      id: 'aviator-shades',
      name: 'Aviator Shades',
      price: 320.00,
      category: 'Accessories',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9KWjX6IBlpZxbVR4_ND-QvdDBC1dxbIs_VJkrTYZyKq0f5wP0DPjWgiAfXLsnTGYFfTBw5t82btKLilty0KHl28n9cu_r2ogeNLkE0d1wDeHs4IrBY4elimWVsO34aCHJoJJrVFmh1SRQymaCEfNDg7_XfgHlDCQdnxcrWoQglFGPgxGfo4jWkb_n1Wm68ZZiXIbX41PLEs-FFagc-Gpismi4zW5LDolItLgqOyRiuciY98AZn3ObtaaG09hlbEOxfRUAskM-FtQ',
      description: 'Classic silver-frame aviators with UV-protective lenses. Lightweight and stylish, designed for sunny days and driving.'
    },
    {
      id: 'cashmere-overcoat',
      name: 'Cashmere Overcoat',
      price: 1450.00,
      category: 'Coats & Jackets',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUtbbrT6IRGRMRWtT9gz7lMOvnXqEQ1xPrBNrHLSsXskEEvCS9o8yAhY07o-fVSuXIGURlrn1tVYBiI-2blXNi53LVkm-70i8bCk4_i78z3W0zrEdi29ifAuTwjfP6C4qPWZLnk1iysO_h7Zt5yJfOA7wPRFbinKaJUs_1MCT8Op1hfGUNTVBSucMiVSA-kaEBnVVZHJVTJ6wWbonrq4ye47miT_z9_kwXIljUclCwsNQCYtjiWeuak_f30Df8ayBWgan0pUqb-Xw',
      description: 'The ultimate in luxury, this grey cashmere overcoat offers unmatched softness and warmth. A sophisticated choice for winter.'
    },
    {
      id: 'dress-leather-belt',
      name: 'Dress Leather Belt',
      price: 195.00,
      category: 'Accessories',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBN5_fmuq9UjJjMOeAVHOYJx5CBv0KkeJU5h0nsNC-jReoghSjqDZEnrSDLqk30f7KHochV7IXU4fhFc-8VS2-xB8OxOWBaFA8U2Bz1lAZ3kEHscXyli3A1ng3tnnqNsboKlRUlKBLNJnPJuu5NJDWsOtqIhkyomDfkZ6VqtfpXvwEvuBp7XPOaCduVUxxPDVQT-YAazLxwVQKwtnASCBUZo4tMbUxd6299keUbOGIknZdnwaZAlZbqbckCj5rrmChgewBC1r1S3P4',
      description: 'A polished black leather belt with a sleek silver buckle. The perfect finishing touch for any formal outfit.'
    },
    {
      id: 'aero-knit-sneaker',
      name: 'Aero Knit Sneaker',
      price: 340.00,
      category: 'Shoes',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBDNYhqL5tRBvvY15DDt1Hyjb_WGSbxJtniw1gLbRd4eYGZdq30SD55wS4s3f4aKR7Db015i8JJXF8EYQ7zlxLACM3Dn9GDcGi95LXlmCDDPWZbOpYpyxsx2JCzcqGtZm7YQpy2eaxWpqYbifSm8oKoRrQH9cb_Sh5pxnaA266-DZfWM6NswiFQaEYUA_ZhPbVrxG_N4kEEQb_727NWTi4xjFsm4OiLne1bijlnuqNvVF6VPZ77DQ0LCESSfS8qnBskwvbCvHFVF8s',
      description: 'High-performance red knit sneakers with breathable fabric and a cushioned sole. Combines athletic function with street style.'
    }
  ];

  function init() {
    // Router for Single Page effect on Products
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (window.location.pathname.endsWith('products.html')) {
      if (productId) {
        showDetailView(productId);
      } else {
        showListingView();
      }
    }

    bindEvents();
  }

  function bindEvents() {
    // Add To Cart Global Listener
    document.body.addEventListener('click', (e) => {
      const btn = e.target.closest('.add-to-cart-btn');
      if (btn) {
        e.stopPropagation();
        e.preventDefault();

        // Construct product object
        let product = null;
        // Method 1: Dataset on button
        if (btn.dataset.name) {
          product = {
            id: btn.dataset.name.replace(/\s+/g, '-').toLowerCase(), // Fallback ID
            name: btn.dataset.name,
            price: parseFloat(btn.dataset.price),
            image: btn.dataset.image,
            quantity: 1
          };
        }
        // Method 2: Parsed from card (Home/Listing)
        else {
          const card = btn.closest('.product-card') || btn.closest('.product-item');
          if (card) {
            const id = card.dataset.id;
            const productData = products.find(p => p.id === id);
            if (productData) {
              product = { ...productData, quantity: 1 };
            }
          }
        }

        if (product) {
          Cart.addToCart(product);
        }
      }
    });

    // Search Listener
    const searchInput = document.querySelector('input[placeholder*="Search"]');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const items = document.querySelectorAll('.product-item, .product-card');
        items.forEach(item => {
          const title = item.querySelector('h3')?.innerText.toLowerCase();
          if (title && title.includes(term)) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        });
      });
    }

    // Filter Listener (Category)
    const filters = document.querySelectorAll('.filter-checkbox');
    if (filters.length > 0) {
      filters.forEach(cb => cb.addEventListener('change', () => {
        const selected = Array.from(filters).filter(c => c.checked).map(c => c.value);
        const items = document.querySelectorAll('.product-item');
        items.forEach(item => {
          const cat = item.dataset.category;
          if (selected.length === 0 || selected.includes(cat)) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        });
      }));
    }

    // Product Card Click -> Detail View
    const productItems = document.querySelectorAll('.product-item, .product-card');
    productItems.forEach(item => {
      item.addEventListener('click', (e) => {
        if (e.target.closest('.add-to-cart-btn')) return;
        const id = item.dataset.id;
        // If on homepage, go to products.html?id=...
        // If on products.html, we can just switch view OR reload with param. Reload is safer for history.
        if (id) {
          window.location.href = `products.html?id=${id}`;
        }
      });
    });
  }

  function showDetailView(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const listingView = document.getElementById('product-listing-view');
    const detailView = document.getElementById('product-detail-view');

    if (listingView && detailView) {
      listingView.classList.add('hidden');
      detailView.classList.remove('hidden');

      // Populate Data
      detailView.querySelector('#detail-title').innerText = product.name;
      detailView.querySelector('#detail-price').innerText = `$${product.price.toFixed(2)}`;
      detailView.querySelector('#detail-desc').innerText = product.description;
      detailView.querySelector('#detail-image').src = product.image;

      const btn = detailView.querySelector('.add-to-cart-btn');
      if (btn) {
        btn.dataset.name = product.name;
        btn.dataset.price = product.price;
        btn.dataset.image = product.image;
      }
    }
  }

  function showListingView() {
    const listingView = document.getElementById('product-listing-view');
    const detailView = document.getElementById('product-detail-view');
    if (listingView && detailView) {
      listingView.classList.remove('hidden');
      detailView.classList.add('hidden');
    }
  }

  return { init, products };
})();

document.addEventListener('DOMContentLoaded', Main.init);

async function fetchJSON(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) throw new Error('Request failed');
  return res.json();
}

document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname;

  if (path.endsWith('/products.html')) {
    const listEl = document.getElementById('products-list');
    const form = document.getElementById('product-form');

    const loadProducts = async () => {
      const items = await fetchJSON('/api/items');
      listEl.innerHTML = '';
      items.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.id}: ${item.name} - ${item.price}`;
        listEl.appendChild(li);
      });
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const body = {
        name: formData.get('name'),
        price: formData.get('price')
      };
      await fetchJSON('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      form.reset();
      loadProducts();
    });

    loadProducts();
  }

  if (path.endsWith('/stats.html')) {
    const statsEl = document.getElementById('stats');

    const loadStats = async () => {
      const stats = await fetchJSON('/api/stats');
      statsEl.innerHTML = `
        <p>Liczba produktów: ${stats.totalItems}</p>
        <p>Instancja backendu: ${stats.instanceId}</p>
      `;
    };

    loadStats();
  }
});

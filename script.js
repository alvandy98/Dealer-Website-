const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const number = new Intl.NumberFormat('en-US');

function business() {
  const d = window.DEALERSHIP;
  document.querySelectorAll('[data-business-name]').forEach(el => el.textContent = d.name);
  document.querySelectorAll('[data-phone-display]').forEach(el => el.textContent = d.phoneDisplay);
  document.querySelectorAll('[data-phone-link]').forEach(el => el.href = `tel:${d.phoneLink}`);
  document.querySelectorAll('[data-email]').forEach(el => el.textContent = d.email);
  document.querySelectorAll('[data-email-link]').forEach(el => el.href = `mailto:${d.email}`);
  document.querySelectorAll('[data-city]').forEach(el => el.textContent = d.city);
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
}

function vehiclePrice(v) {
  return v.price ? money.format(v.price) : 'Contact for price';
}

function vehicleMileage(v) {
  return v.mileage ? `${number.format(v.mileage)} miles` : 'Mileage available upon request';
}

function card(v, pathPrefix = '') {
  const badgeClass = v.status === 'Available' ? 'badge available' : 'badge coming';
  return `
    <article class="vehicle-card">
      <a class="vehicle-image" href="${pathPrefix}vehicle.html?id=${encodeURIComponent(v.id)}">
        <img src="${pathPrefix}${v.image}" alt="${v.year} ${v.make} ${v.model}" onerror="this.src='${pathPrefix}assets/images/vehicle-placeholder.jpg'">
        <span class="${badgeClass}">${v.status}</span>
      </a>
      <div class="vehicle-card-body">
        <p class="eyebrow">Stock ${v.stock}</p>
        <h3><a href="${pathPrefix}vehicle.html?id=${encodeURIComponent(v.id)}">${v.year} ${v.make} ${v.model}</a></h3>
        <p class="vehicle-meta">${vehicleMileage(v)}</p>
        <div class="vehicle-card-footer">
          <strong>${vehiclePrice(v)}</strong>
          <a class="text-link" href="${pathPrefix}vehicle.html?id=${encodeURIComponent(v.id)}">View details →</a>
        </div>
      </div>
    </article>`;
}

function renderFeatured() {
  const el = document.querySelector('#featured-inventory');
  if (!el) return;
  el.innerHTML = window.VEHICLES.filter(v => v.featured).slice(0, 3).map(v => card(v)).join('');
}

function renderInventory() {
  const grid = document.querySelector('#inventory-grid');
  if (!grid) return;
  const search = document.querySelector('#inventory-search');
  const status = document.querySelector('#inventory-status');

  function update() {
    const q = (search.value || '').toLowerCase().trim();
    const selected = status.value;
    const matches = window.VEHICLES.filter(v => {
      const text = `${v.year} ${v.make} ${v.model} ${v.trim} ${v.stock}`.toLowerCase();
      return (!q || text.includes(q)) && (!selected || v.status === selected);
    });
    grid.innerHTML = matches.length ? matches.map(v => card(v)).join('') : '<p class="empty-state">No vehicles match those filters.</p>';
    document.querySelector('#inventory-count').textContent = `${matches.length} vehicle${matches.length === 1 ? '' : 's'}`;
  }

  search.addEventListener('input', update);
  status.addEventListener('change', update);
  update();
}

function renderVehicle() {
  const root = document.querySelector('#vehicle-detail');
  if (!root) return;
  const id = new URLSearchParams(location.search).get('id');
  const v = window.VEHICLES.find(item => item.id === id) || window.VEHICLES[0];
  document.title = `${v.year} ${v.make} ${v.model} | ${window.DEALERSHIP.name}`;

  const specs = [
    ['Price', vehiclePrice(v)], ['Mileage', vehicleMileage(v)], ['Title', v.title],
    ['Drivetrain', v.drivetrain || 'Available upon request'], ['Transmission', v.transmission || 'Available upon request'],
    ['Exterior', v.exterior || 'Available upon request'], ['Interior', v.interior || 'Available upon request'],
    ['Stock', v.stock], ['VIN', v.vin]
  ];

  root.innerHTML = `
    <div class="vehicle-detail-grid">
      <div>
        <div class="main-photo"><img id="main-vehicle-photo" src="${v.gallery[0]}" alt="${v.year} ${v.make} ${v.model}" onerror="this.src='assets/images/vehicle-placeholder.jpg'"></div>
        <div class="thumbnail-row">
          ${v.gallery.map((src, i) => `<button class="thumbnail ${i === 0 ? 'active' : ''}" type="button" data-src="${src}"><img src="${src}" alt="Vehicle photo ${i + 1}" onerror="this.src='assets/images/vehicle-placeholder.jpg'"></button>`).join('')}
        </div>
      </div>
      <div class="vehicle-summary">
        <span class="badge ${v.status === 'Available' ? 'available' : 'coming'}">${v.status}</span>
        <p class="eyebrow">Stock ${v.stock}</p>
        <h1>${v.year} ${v.make} ${v.model}</h1>
        <p class="detail-price">${vehiclePrice(v)}</p>
        <p class="detail-mileage">${vehicleMileage(v)}</p>
        <p>${v.description}</p>
        <div class="button-row">
          <a class="button primary" href="contact.html?vehicle=${encodeURIComponent(`${v.year} ${v.make} ${v.model}`)}">Ask about this vehicle</a>
          <a class="button secondary" data-phone-link href="#">Call <span data-phone-display></span></a>
        </div>
      </div>
    </div>
    <section class="detail-section">
      <h2>Vehicle details</h2>
      <div class="spec-grid">${specs.map(([label, value]) => `<div><span>${label}</span><strong>${value}</strong></div>`).join('')}</div>
    </section>
    <section class="detail-section two-column">
      <div><h2>Highlighted features</h2><ul class="check-list">${v.features.map(f => `<li>${f}</li>`).join('')}</ul></div>
      <div class="disclosure-box"><h2>Transparent vehicle history</h2><p>We provide title and known repair information before purchase. Buyers are encouraged to review available documentation, inspect the vehicle, and arrange an independent pre-purchase inspection.</p></div>
    </section>`;

  root.querySelectorAll('.thumbnail').forEach(btn => btn.addEventListener('click', () => {
    root.querySelector('#main-vehicle-photo').src = btn.dataset.src;
    root.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
  }));
  business();
}

function paymentCalculator() {
  const form = document.querySelector('#payment-calculator');
  if (!form) return;
  const output = document.querySelector('#payment-result');
  function calculate(e) {
    if (e) e.preventDefault();
    const price = Number(form.price.value) || 0;
    const down = Number(form.down.value) || 0;
    const trade = Number(form.trade.value) || 0;
    const apr = (Number(form.apr.value) || 0) / 100 / 12;
    const months = Number(form.months.value) || 60;
    const principal = Math.max(0, price - down - trade);
    let payment = principal / months;
    if (apr > 0) payment = principal * (apr * Math.pow(1 + apr, months)) / (Math.pow(1 + apr, months) - 1);
    output.innerHTML = `<span>Estimated monthly payment</span><strong>${money.format(payment)}</strong><small>Estimated amount financed: ${money.format(principal)}. Taxes, fees, insurance, lender terms, and eligibility are not included.</small>`;
  }
  form.addEventListener('submit', calculate);
  calculate();
}

function contactPrefill() {
  const field = document.querySelector('#vehicle-interest');
  if (!field) return;
  const vehicle = new URLSearchParams(location.search).get('vehicle');
  if (vehicle) field.value = vehicle;
}

function nav() {
  const button = document.querySelector('.menu-button');
  const links = document.querySelector('.nav-links');
  if (!button || !links) return;
  button.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    button.setAttribute('aria-expanded', String(open));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  business(); nav(); renderFeatured(); renderInventory(); renderVehicle(); paymentCalculator(); contactPrefill();
});

const initialData = {
  clients: [
    { id: 'C-1001', name: 'Sophie Martin', company: '', phone: '06 12 34 56 78', email: 'sophie.martin@email.fr', city: 'Lyon', createdAt: '2026-03-12' },
    { id: 'C-1002', name: 'Thomas Bernard', company: '', phone: '06 23 45 67 89', email: 't.bernard@email.fr', city: 'Villeurbanne', createdAt: '2026-04-04' },
    { id: 'C-1003', name: 'Garage du Parc', company: 'Garage du Parc', phone: '04 72 00 18 42', email: 'contact@garageduparc.fr', city: 'Lyon', createdAt: '2026-02-20' },
    { id: 'C-1004', name: 'Julie Petit', company: '', phone: '06 45 67 89 01', email: 'julie.petit@email.fr', city: 'Bron', createdAt: '2026-05-08' },
    { id: 'C-1005', name: 'Nicolas Leroy', company: '', phone: '06 56 78 90 12', email: 'n.leroy@email.fr', city: 'Lyon', createdAt: '2026-05-19' }
  ],
  vehicles: [
    { id: 'V-2001', clientId: 'C-1001', plate: 'GH-284-PL', make: 'Peugeot', model: '308', year: 2021, mileage: 58420, fuel: 'Diesel', color: 'Gris Artense' },
    { id: 'V-2002', clientId: 'C-1002', plate: 'FR-915-MK', make: 'Renault', model: 'Clio V', year: 2022, mileage: 32100, fuel: 'Essence', color: 'Bleu iron' },
    { id: 'V-2003', clientId: 'C-1003', plate: 'DX-643-AT', make: 'Citroën', model: 'Jumpy', year: 2020, mileage: 87450, fuel: 'Diesel', color: 'Blanc' },
    { id: 'V-2004', clientId: 'C-1004', plate: 'JV-372-LE', make: 'Toyota', model: 'Yaris', year: 2023, mileage: 18900, fuel: 'Hybride', color: 'Rouge' },
    { id: 'V-2005', clientId: 'C-1005', plate: 'KT-851-RS', make: 'Volkswagen', model: 'Golf 8', year: 2021, mileage: 46300, fuel: 'Essence', color: 'Noir' }
  ],
  orders: [
    { id: 'OR-2026-038', clientId: 'C-1001', vehicleId: 'V-2001', service: 'Révision générale', technician: 'Lucas Moreau', status: 'En cours', progress: 68, date: '2026-12-14', amount: 486, dueDate: '2026-12-15' },
    { id: 'OR-2026-037', clientId: 'C-1003', vehicleId: 'V-2003', service: 'Remplacement embrayage', technician: 'Karim Benali', status: 'En attente pièces', progress: 35, date: '2026-12-13', amount: 1240, dueDate: '2026-12-16' },
    { id: 'OR-2026-036', clientId: 'C-1002', vehicleId: 'V-2002', service: 'Diagnostic moteur', technician: 'Lucas Moreau', status: 'En cours', progress: 82, date: '2026-12-12', amount: 215, dueDate: '2026-12-14' },
    { id: 'OR-2026-035', clientId: 'C-1004', vehicleId: 'V-2004', service: 'Peinture pare-chocs', technician: 'Mehdi Laurent', status: 'Contrôle qualité', progress: 92, date: '2026-12-11', amount: 680, dueDate: '2026-12-14' },
    { id: 'OR-2026-034', clientId: 'C-1005', vehicleId: 'V-2005', service: 'Réparation aile avant', technician: 'Mehdi Laurent', status: 'Terminé', progress: 100, date: '2026-12-10', amount: 895, dueDate: '2026-12-13' },
    { id: 'OR-2026-033', clientId: 'C-1001', vehicleId: 'V-2001', service: 'Changement pneumatiques', technician: 'Karim Benali', status: 'À planifier', progress: 0, date: '2026-12-09', amount: 340, dueDate: '2026-12-17' }
  ],
  appointments: [
    { id: 'RDV-001', clientId: 'C-1002', vehicleId: 'V-2002', service: 'Diagnostic moteur', date: '2026-12-14', time: '09:00', status: 'Confirmé' },
    { id: 'RDV-002', clientId: 'C-1004', vehicleId: 'V-2004', service: 'Contrôle après peinture', date: '2026-12-14', time: '10:30', status: 'Confirmé' },
    { id: 'RDV-003', clientId: 'C-1001', vehicleId: 'V-2001', service: 'Restitution véhicule', date: '2026-12-14', time: '14:00', status: 'À confirmer' },
    { id: 'RDV-004', clientId: 'C-1005', vehicleId: 'V-2005', service: 'Estimation carrosserie', date: '2026-12-15', time: '08:30', status: 'Confirmé' },
    { id: 'RDV-005', clientId: 'C-1003', vehicleId: 'V-2003', service: 'Réception pièces', date: '2026-12-15', time: '11:00', status: 'Confirmé' },
    { id: 'RDV-006', clientId: 'C-1002', vehicleId: 'V-2002', service: 'Livraison véhicule', date: '2026-12-16', time: '16:00', status: 'Confirmé' }
  ],
  stock: [
    { id: 'ST-301', name: 'Filtre à huile', reference: 'FO-5W30-01', category: 'Filtres', quantity: 18, minimum: 8, unitPrice: 12.5, supplier: 'Auto Pièces Rhône' },
    { id: 'ST-302', name: 'Plaquettes de frein AV', reference: 'PB-PEU-308', category: 'Freinage', quantity: 4, minimum: 6, unitPrice: 48, supplier: 'Distrib Auto' },
    { id: 'ST-303', name: 'Huile moteur 5W30 (5L)', reference: 'HUI-5W30-5', category: 'Lubrifiants', quantity: 22, minimum: 10, unitPrice: 36, supplier: 'Auto Pièces Rhône' },
    { id: 'ST-304', name: 'Peinture base hydrodiluable', reference: 'PEI-BAS-2K', category: 'Carrosserie', quantity: 3, minimum: 5, unitPrice: 89, supplier: 'ColorTech' },
    { id: 'ST-305', name: 'Filtre habitacle', reference: 'FH-CLIO-V', category: 'Filtres', quantity: 11, minimum: 5, unitPrice: 16, supplier: 'Distrib Auto' },
    { id: 'ST-306', name: 'Mastic polyester (1kg)', reference: 'MAS-POLY-1', category: 'Carrosserie', quantity: 7, minimum: 4, unitPrice: 21.5, supplier: 'ColorTech' }
  ],
  invoices: [
    { id: 'FAC-2026-021', clientId: 'C-1005', orderId: 'OR-2026-034', date: '2026-12-13', amount: 895, status: 'Payée', method: 'Carte bancaire' },
    { id: 'FAC-2026-020', clientId: 'C-1004', orderId: 'OR-2026-035', date: '2026-12-12', amount: 680, status: 'En attente', method: 'Virement' },
    { id: 'FAC-2026-019', clientId: 'C-1002', orderId: 'OR-2026-032', date: '2026-12-11', amount: 325, status: 'En retard', method: 'Virement' },
    { id: 'FAC-2026-018', clientId: 'C-1001', orderId: 'OR-2026-030', date: '2026-12-10', amount: 412, status: 'Payée', method: 'Carte bancaire' }
  ]
};

const pageNames = {
  dashboard: "Vue d'ensemble",
  orders: 'Ordres de réparation',
  planning: 'Planning',
  clients: 'Clients',
  vehicles: 'Véhicules',
  stock: 'Stock & fournisseurs',
  invoices: 'Facturation',
  reports: 'Rapports'
};

let data = structuredClone(initialData);
let currentUser = null;
let garageName = 'Atelier Garage';
let backendAvailable = false;
let activePage = 'dashboard';
let activeFilter = 'Tous les statuts';
let searchTerm = '';
let planningStart = new Date('2026-12-14T12:00:00');

async function saveData() {
  if (!backendAvailable) return 'failed';

  try {
    const response = await fetch('/api/data', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await response.json();
    if (response.status === 401) {
      currentUser = null;
      backendAvailable = false;
      renderAuthScreen('login', 'Votre session a expiré. Connectez-vous à nouveau.');
      return 'failed';
    }
    if (!response.ok) throw new Error(result.error || `Erreur HTTP ${response.status}`);
    return 'database';
  } catch (error) {
    console.error('Impossible d’enregistrer les données dans la base SQLite.', error);
    backendAvailable = false;
    renderAuthScreen('unavailable', 'Le serveur a interrompu la connexion. Réessayez avant de poursuivre.');
    return 'failed';
  }
}

async function initializeApp() {
  document.getElementById('app-shell').hidden = true;
  document.getElementById('auth-screen').hidden = false;
  document.getElementById('auth-screen').innerHTML = '<div class="auth-loading"><span class="auth-spinner"></span><p>Vérification de votre session…</p></div>';
  try {
    const sessionResponse = await fetch('/api/auth/session', { cache: 'no-store' });
    if (!sessionResponse.ok) throw new Error(`Erreur HTTP ${sessionResponse.status}`);
    const session = await sessionResponse.json();
    garageName = session.garage || 'Atelier Garage';
    if (session.setup_required) {
      backendAvailable = false;
      renderAuthScreen('setup');
      return;
    }
    if (!session.authenticated) {
      backendAvailable = false;
      renderAuthScreen('login');
      return;
    }
    currentUser = session.user;
    backendAvailable = true;
    const dataResponse = await fetch('/api/data', { cache: 'no-store' });
    if (dataResponse.status === 401) {
      currentUser = null;
      backendAvailable = false;
      renderAuthScreen('login', 'Votre session a expiré. Connectez-vous à nouveau.');
      return;
    }
    if (!dataResponse.ok) throw new Error(`Erreur HTTP ${dataResponse.status}`);
    const result = await dataResponse.json();
    if (result.initialized) {
      data = Object.fromEntries(Object.keys(initialData).map((key) => [key, Array.isArray(result.data[key]) ? result.data[key] : []]));
    } else {
      data = structuredClone(initialData);
      if (await saveData() !== 'database') return;
    }
  } catch (error) {
    console.error('Impossible de joindre le serveur AtelierPro.', error);
    backendAvailable = false;
    renderAuthScreen('unavailable', 'Le serveur est inaccessible. Vérifiez qu’il est démarré, puis réessayez.');
    return;
  }
  document.getElementById('auth-screen').hidden = true;
  document.getElementById('app-shell').hidden = false;
  render();
}

function renderAuthScreen(mode, message = '') {
  const isSetup = mode === 'setup';
  const isUnavailable = mode === 'unavailable';
  const authScreen = document.getElementById('auth-screen');
  document.getElementById('app-shell').hidden = true;
  authScreen.hidden = false;
  if (isUnavailable) {
    authScreen.innerHTML = `<section class="auth-card auth-error-card"><div class="auth-brand"><span class="brand-mark"><svg viewBox="0 0 24 24"><path d="M21 7.5a6.5 6.5 0 0 1-8.8 6.1L6.5 19.3a2.1 2.1 0 0 1-3-3l5.7-5.7A6.5 6.5 0 0 1 17 2.2l-3.6 3.6.8 3 3 .8L21 6z"/></svg></span><span class="brand-name">atelier<span>pro</span></span></div><div class="auth-error-icon">!</div><h1>Connexion au serveur impossible</h1><p>${escapeHtml(message)}</p><button class="button button-primary auth-submit" type="button" data-auth-retry>Réessayer</button></section>`;
    return;
  }
  const title = isSetup ? 'Configurez votre accès' : 'Connexion';
  const subtitle = isSetup
    ? `Créez le compte administrateur de l’espace « ${garageName} ».`
    : `Entrez vos informations pour accéder à l’espace du garage « ${garageName} ».`;
  const fields = isSetup
    ? `<label class="auth-field"><span>Votre nom</span><input name="name" type="text" autocomplete="name" placeholder="Ex. Marc Dupont" maxlength="100" required /></label><label class="auth-field"><span>Identifiant</span><input name="username" type="text" autocomplete="username" placeholder="Choisissez un identifiant" minlength="3" maxlength="64" required /></label><label class="auth-field"><span>Mot de passe</span><input name="password" type="password" autocomplete="new-password" placeholder="12 caractères minimum" minlength="12" maxlength="256" required /></label>`
    : `<label class="auth-field"><span>Votre nom</span><input name="name" type="text" autocomplete="name" placeholder="Le nom associé à votre compte" maxlength="100" required /></label><label class="auth-field"><span>Identifiant</span><input name="username" type="text" autocomplete="username" placeholder="Votre identifiant" maxlength="64" required /></label><label class="auth-field"><span>Mot de passe</span><input name="password" type="password" autocomplete="current-password" placeholder="Votre mot de passe" maxlength="256" required /></label>`;
  authScreen.innerHTML = `<div class="auth-layout"><section class="auth-showcase"><div class="auth-brand auth-brand-light"><span class="brand-mark"><svg viewBox="0 0 24 24"><path d="M21 7.5a6.5 6.5 0 0 1-8.8 6.1L6.5 19.3a2.1 2.1 0 0 1-3-3l5.7-5.7A6.5 6.5 0 0 1 17 2.2l-3.6 3.6.8 3 3 .8L21 6z"/></svg></span><span class="brand-name">atelier<span>pro</span><small>GESTION D'ATELIER</small></span></div><div class="auth-pitch"><span class="auth-overline">VOTRE ATELIER, ENFIN SIMPLIFIÉ</span><h2>Tout votre garage.<br /><span>Au même endroit.</span></h2><p>Clients, véhicules, réparations et équipe : pilotez votre atelier en toute sérénité.</p><div class="auth-feature"><span>✓</span>Suivez chaque réparation en temps réel</div><div class="auth-feature"><span>✓</span>Gardez la maîtrise de votre stock</div><div class="auth-feature"><span>✓</span>Retrouvez tout l’historique client</div></div><div class="auth-showcase-footer">Pensé pour les pros de l’automobile <span>·</span> AtelierPro</div><div class="auth-glow auth-glow-one"></div><div class="auth-glow auth-glow-two"></div></section><section class="auth-form-side"><div class="auth-card"><div class="auth-card-brand"><span class="brand-mark"><svg viewBox="0 0 24 24"><path d="M21 7.5a6.5 6.5 0 0 1-8.8 6.1L6.5 19.3a2.1 2.1 0 0 1-3-3l5.7-5.7A6.5 6.5 0 0 1 17 2.2l-3.6 3.6.8 3 3 .8L21 6z"/></svg></span><span class="brand-name">atelier<span>pro</span></span></div><p class="eyebrow">${isSetup ? 'PREMIÈRE CONNEXION' : 'ESPACE SÉCURISÉ'}</p><h1>${title}</h1><p class="auth-subtitle">${subtitle}</p>${message ? `<div class="auth-message" role="alert">${escapeHtml(message)}</div>` : ''}<form id="auth-form" data-auth-mode="${isSetup ? 'setup' : 'login'}"><div class="auth-fields">${fields}</div><button class="button button-primary auth-submit" type="submit"><span>${isSetup ? 'Créer mon espace sécurisé' : 'Se connecter'}</span><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form><div class="auth-security"><svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></svg><span>Connexion protégée · Vos données restent dans votre garage</span></div></div></section></div>`;
}

async function submitAuthentication(form) {
  const mode = form.dataset.authMode;
  const values = Object.fromEntries(new FormData(form).entries());
  const submitButton = form.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.classList.add('is-loading');
  const payload = { ...values };
  try {
    const response = await fetch(mode === 'setup' ? '/api/auth/setup' : '/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || `Erreur HTTP ${response.status}`);
    await initializeApp();
  } catch (error) {
    renderAuthScreen(mode, error.message || 'Connexion impossible. Réessayez.');
  }
}

async function logout() {
  try {
    const response = await fetch('/api/auth/logout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{}'
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || `Erreur HTTP ${response.status}`);
    currentUser = null;
    backendAvailable = false;
    data = Object.fromEntries(Object.keys(initialData).map((key) => [key, []]));
    renderAuthScreen('login', 'Vous êtes déconnecté.');
  } catch (error) {
    console.error('Impossible de fermer la session AtelierPro.', error);
    showToast('Déconnexion impossible. Vérifiez la connexion au serveur.');
  }
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function formatCurrency(value) {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(Number(value) || 0);
}

function formatDate(value, options = { day: '2-digit', month: 'short' }) {
  if (!value) return '—';
  return new Intl.DateTimeFormat('fr-FR', options).format(new Date(`${value}T12:00:00`));
}

function getClient(id) { return data.clients.find((client) => client.id === id); }
function getVehicle(id) { return data.vehicles.find((vehicle) => vehicle.id === id); }
function getClientName(id) { return getClient(id)?.name || 'Client supprimé'; }
function getVehicleName(id) {
  const vehicle = getVehicle(id);
  return vehicle ? `${vehicle.make} ${vehicle.model}` : 'Véhicule supprimé';
}
function initials(name = '') {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0] || '').join('').toUpperCase();
}
function avatarClass(index) { return ['indigo', 'rose', 'green', 'blue', 'gold'][index % 5]; }
function statusClass(status) {
  if (status === 'Terminé' || status === 'Payée') return 'completed';
  if (status === 'En cours') return 'in-progress';
  if (status === 'En attente pièces' || status === 'En attente' || status === 'À planifier') return 'waiting';
  if (status === 'En retard' || status === 'Annulée') return 'overdue';
  return '';
}
function statusPill(status) { return `<span class="status-pill ${statusClass(status)}">${escapeHtml(status)}</span>`; }
function heading(kicker, title, description, actions = '') {
  return `<div class="page-heading"><div><p class="eyebrow">${escapeHtml(kicker)}</p><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p></div><div class="heading-actions">${actions}</div></div>`;
}
function button(label, type, variant = 'button-primary', icon = 'plus') {
  const path = icon === 'download' ? '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>' : '<path d="M12 5v14M5 12h14"/>';
  return `<button class="button ${variant}" data-create="${type}" type="button"><svg viewBox="0 0 24 24">${path}</svg>${escapeHtml(label)}</button>`;
}

function updateShell() {
  document.getElementById('breadcrumb-current').textContent = pageNames[activePage];
  document.getElementById('open-order-count').textContent = data.orders.filter((order) => order.status !== 'Terminé').length;
  document.getElementById('stock-alert-dot').hidden = !data.stock.some((item) => item.quantity <= item.minimum);
  document.getElementById('today-label').textContent = new Intl.DateTimeFormat('fr-FR', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).format(new Date());
  document.getElementById('garage-name').textContent = currentUser?.garage || 'Mon garage';
  document.getElementById('user-name').textContent = currentUser?.name || 'Administrateur';
  document.getElementById('user-avatar').textContent = initials(currentUser?.name || 'AD');
  document.querySelectorAll('.nav-link').forEach((link) => link.classList.toggle('active', link.dataset.page === activePage));
}

function render() {
  updateShell();
  const views = {
    dashboard: renderDashboard,
    orders: renderOrders,
    planning: renderPlanning,
    clients: renderClients,
    vehicles: renderVehicles,
    stock: renderStock,
    invoices: renderInvoices,
    reports: renderReports
  };
  document.getElementById('page-content').innerHTML = views[activePage]();
}

function renderDashboard() {
  const openOrders = data.orders.filter((order) => order.status !== 'Terminé');
  const awaiting = data.invoices.filter((invoice) => invoice.status !== 'Payée');
  const todayAppointments = data.appointments.filter((item) => item.date === '2026-12-14').sort((a, b) => a.time.localeCompare(b.time));
  const active = openOrders.slice(0, 4);
  const bars = [45, 59, 52, 74, 63, 83, 68, 92, 75, 96, 79, 87];
  const chart = bars.map((height, index) => `<div class="chart-group"><div class="chart-bar" style="height:${Math.round(height * .53)}%"></div><div class="chart-bar primary" style="height:${height}%"></div><span class="chart-label">${['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'][index % 6]}</span></div>`).join('');
  const appointments = todayAppointments.length ? todayAppointments.map((item, index) => `<div class="agenda-item"><span class="agenda-time">${escapeHtml(item.time)}</span><span class="agenda-line ${index % 3 === 1 ? 'blue' : index % 3 === 2 ? 'green' : ''}"></span><span class="agenda-info"><strong>${escapeHtml(item.service)}</strong><small>${escapeHtml(getClientName(item.clientId))} · ${escapeHtml(getVehicleName(item.vehicleId))}</small></span>${item.status === 'À confirmer' ? '<span class="agenda-tag">À confirmer</span>' : ''}</div>`).join('') : '<div class="agenda-empty">Aucun rendez-vous aujourd’hui.</div>';
  const workRows = active.length ? active.map((order) => `<div class="work-row"><div class="work-primary"><strong>${escapeHtml(order.id)} · ${escapeHtml(getClientName(order.clientId))}</strong><small>${escapeHtml(order.service)}</small></div><span class="work-type">${escapeHtml(order.technician || 'À affecter')}</span><div class="progress-wrap"><span class="progress-track"><span style="width:${Math.max(0, Math.min(100, Number(order.progress) || 0))}%"></span></span><span>${Number(order.progress) || 0}%</span></div></div>`).join('') : '<div class="empty-state">Aucun ordre de réparation ouvert.</div>';
  return `${heading('LUNDI 14 DÉCEMBRE 2026', 'Bonjour Marc 👋', 'Voici ce qui se passe dans votre atelier aujourd’hui.', `${button('Nouvel ordre de réparation', 'order')}<button class="button button-secondary" data-page="planning"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>Voir le planning</button>`)}
    <div class="stats-grid">
      <article class="stat-card"><div class="stat-head"><span>Ordres ouverts</span><span class="stat-icon orange"><svg viewBox="0 0 24 24"><path d="M8 4h11a2 2 0 0 1 2 2v14H5V6a2 2 0 0 1 2-2"/><path d="M9 2h6v4H9zM8 11h10M8 15h6"/></svg></span></div><div class="stat-value-row"><strong class="stat-value">${openOrders.length}</strong><span class="stat-delta">+2</span></div><div class="stat-foot">par rapport à la semaine dernière</div></article>
      <article class="stat-card"><div class="stat-head"><span>Chiffre d'affaires · Déc.</span><span class="stat-icon blue"><svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="m7 14 4-4 4 3 6-7"/></svg></span></div><div class="stat-value-row"><strong class="stat-value">${formatCurrency(data.invoices.reduce((sum, invoice) => sum + Number(invoice.amount || 0), 0))}</strong><span class="stat-delta">+12,8%</span></div><div class="stat-foot">vs. mois précédent</div></article>
      <article class="stat-card"><div class="stat-head"><span>Rendez-vous aujourd’hui</span><span class="stat-icon green"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg></span></div><div class="stat-value-row"><strong class="stat-value">${todayAppointments.length}</strong><span class="stat-delta">2 à confirmer</span></div><div class="stat-foot">prochain : ${todayAppointments[0]?.time || '—'}</div></article>
      <article class="stat-card"><div class="stat-head"><span>Factures en attente</span><span class="stat-icon purple"><svg viewBox="0 0 24 24"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z"/><path d="M9 8h6M9 12h6"/></svg></span></div><div class="stat-value-row"><strong class="stat-value">${awaiting.length}</strong><span class="stat-delta down">${formatCurrency(awaiting.reduce((sum, invoice) => sum + Number(invoice.amount || 0), 0))}</span></div><div class="stat-foot">à encaisser</div></article>
    </div>
    <div class="dashboard-grid">
      <article class="panel"><div class="panel-header"><div><h2 class="panel-title">Activité de l’atelier</h2><p class="panel-subtitle">Vue de votre chiffre d’affaires sur les 6 derniers mois</p></div><div class="chart-legend"><span><i class="legend-dot"></i>Cette année</span><span><i class="legend-dot muted"></i>Année précédente</span><select class="filter-select" aria-label="Période du graphique"><option>6 derniers mois</option><option>Cette année</option></select></div></div><div class="chart-wrap"><div class="chart"><div class="chart-y"><span>15k €</span><span>10k €</span><span>5k €</span><span>0 €</span></div>${chart}</div></div></article>
      <article class="panel"><div class="panel-header"><div><h2 class="panel-title">Rendez-vous du jour</h2><p class="panel-subtitle">Vos prochains passages à l’atelier</p></div><button class="text-link" data-page="planning">Tout voir →</button></div><div class="agenda-list">${appointments}</div></article>
      <article class="panel"><div class="panel-header"><div><h2 class="panel-title">Travaux en cours</h2><p class="panel-subtitle">Suivez l’avancement des réparations</p></div><button class="text-link" data-page="orders">Voir tous les OR →</button></div><div class="work-list">${workRows}</div></article>
      <article class="panel"><div class="panel-header"><div><h2 class="panel-title">Alertes de stock</h2><p class="panel-subtitle">Réapprovisionnements à prévoir</p></div><button class="text-link" data-page="stock">Gérer le stock →</button></div><div class="agenda-list">${data.stock.filter((item) => item.quantity <= item.minimum).slice(0, 3).map((item) => `<div class="agenda-item"><span class="agenda-line" style="min-height:26px"></span><span class="agenda-info"><strong>${escapeHtml(item.name)}</strong><small>Réf. ${escapeHtml(item.reference)} · Seuil ${item.minimum}</small></span><span class="agenda-tag">${item.quantity} restant${item.quantity > 1 ? 's' : ''}</span></div>`).join('') || '<div class="agenda-empty">Aucune alerte de stock.</div>'}</div></article>
    </div>`;
}

function renderOrders() {
  const orders = filterList(data.orders, ['id', 'service', 'technician', 'status'], ['clientId', 'vehicleId']);
  const rows = orders.map((order) => `<tr><td><button class="table-link">${escapeHtml(order.id)}</button><div class="cell-primary"><small>Créé le ${formatDate(order.date)}</small></div></td><td><div class="cell-primary"><strong>${escapeHtml(getClientName(order.clientId))}</strong><small>${escapeHtml(getVehicleName(order.vehicleId))}</small></div></td><td>${escapeHtml(order.service)}</td><td>${escapeHtml(order.technician || 'À affecter')}</td><td><select class="status-select" data-update-order="${escapeHtml(order.id)}" aria-label="Statut ${escapeHtml(order.id)}">${['À planifier', 'En cours', 'En attente pièces', 'Contrôle qualité', 'Terminé'].map((status) => `<option ${status === order.status ? 'selected' : ''}>${status}</option>`).join('')}</select></td><td><div class="progress-wrap"><span class="progress-track"><span style="width:${Math.max(0, Math.min(100, Number(order.progress) || 0))}%"></span></span><span>${Number(order.progress) || 0}%</span></div></td><td>${formatCurrency(order.amount)}</td><td class="table-actions"><button title="Options" aria-label="Options pour ${escapeHtml(order.id)}">···</button></td></tr>`).join('');
  return `${heading('SUIVI DES INTERVENTIONS', 'Ordres de réparation', 'Planifiez, affectez et suivez les travaux de votre atelier.', button('Créer un ordre', 'order'))}
    <section class="table-panel"><div class="table-toolbar"><div class="table-toolbar-left"><strong class="panel-title">Tous les ordres</strong><span class="result-count">${orders.length} résultat${orders.length > 1 ? 's' : ''}</span></div><div class="filters"><select class="filter-select" id="status-filter"><option>Tous les statuts</option>${['À planifier', 'En cours', 'En attente pièces', 'Contrôle qualité', 'Terminé'].map((status) => `<option ${activeFilter === status ? 'selected' : ''}>${status}</option>`).join('')}</select><button class="button button-secondary button-small" data-create="order"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>Nouvel OR</button></div></div><div class="table-scroll"><table><thead><tr><th>N° OR</th><th>Client / Véhicule</th><th>Intervention</th><th>Technicien</th><th>Statut</th><th>Avancement</th><th>Montant TTC</th><th></th></tr></thead><tbody>${rows || `<tr><td colspan="8"><div class="empty-state">Aucun ordre de réparation ne correspond à votre recherche.</div></td></tr>`}</tbody></table></div></section>`;
}

function renderClients() {
  const clients = filterList(data.clients, ['name', 'company', 'phone', 'email', 'city']);
  const rows = clients.map((client) => {
    const vehicleCount = data.vehicles.filter((vehicle) => vehicle.clientId === client.id).length;
    const orderCount = data.orders.filter((order) => order.clientId === client.id).length;
    const index = data.clients.indexOf(client);
    return `<tr><td><div class="client-cell"><span class="mini-avatar ${avatarClass(index)}">${escapeHtml(initials(client.name))}</span><div class="cell-primary"><strong>${escapeHtml(client.name)}</strong>${client.company ? `<small>${escapeHtml(client.company)}</small>` : ''}</div></div></td><td>${escapeHtml(client.phone || '—')}</td><td>${escapeHtml(client.email || '—')}</td><td>${escapeHtml(client.city || '—')}</td><td>${vehicleCount} véhicule${vehicleCount > 1 ? 's' : ''}</td><td>${orderCount} intervention${orderCount > 1 ? 's' : ''}</td><td class="table-actions"><button title="Options" aria-label="Options pour ${escapeHtml(client.name)}">···</button></td></tr>`;
  }).join('');
  return `${heading('RELATION CLIENT', 'Clients', 'Retrouvez les coordonnées et l’historique de vos clients.', button('Nouveau client', 'client'))}<section class="table-panel"><div class="table-toolbar"><div class="table-toolbar-left"><strong class="panel-title">Carnet clients</strong><span class="result-count">${clients.length} client${clients.length > 1 ? 's' : ''}</span></div><div class="filters"><button class="button button-secondary button-small" data-export="clients"><svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>Exporter</button><button class="button button-secondary button-small" data-create="client"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>Ajouter</button></div></div><div class="table-scroll"><table><thead><tr><th>Client</th><th>Téléphone</th><th>Email</th><th>Ville</th><th>Véhicules</th><th>Historique OR</th><th></th></tr></thead><tbody>${rows || '<tr><td colspan="7"><div class="empty-state">Aucun client trouvé.</div></td></tr>'}</tbody></table></div></section>`;
}

function renderVehicles() {
  const vehicles = filterList(data.vehicles, ['plate', 'make', 'model', 'year', 'fuel'], ['clientId']);
  const rows = vehicles.map((vehicle) => {
    const orderCount = data.orders.filter((order) => order.vehicleId === vehicle.id).length;
    return `<tr><td><span class="plate">${escapeHtml(vehicle.plate)}</span></td><td><div class="cell-primary"><strong>${escapeHtml(vehicle.make)} ${escapeHtml(vehicle.model)}</strong><small>${escapeHtml(vehicle.year)} · ${escapeHtml(vehicle.color || 'Couleur non renseignée')}</small></div></td><td>${escapeHtml(getClientName(vehicle.clientId))}</td><td>${Number(vehicle.mileage || 0).toLocaleString('fr-FR')} km</td><td>${escapeHtml(vehicle.fuel || '—')}</td><td>${orderCount} intervention${orderCount > 1 ? 's' : ''}</td><td class="table-actions"><button title="Options" aria-label="Options ${escapeHtml(vehicle.plate)}">···</button></td></tr>`;
  }).join('');
  return `${heading('PARC AUTOMOBILE', 'Véhicules', 'Les véhicules et leur historique d’interventions en un coup d’œil.', button('Ajouter un véhicule', 'vehicle'))}<section class="table-panel"><div class="table-toolbar"><div class="table-toolbar-left"><strong class="panel-title">Parc véhicules</strong><span class="result-count">${vehicles.length} véhicule${vehicles.length > 1 ? 's' : ''}</span></div><div class="filters"><button class="button button-secondary button-small" data-create="vehicle"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>Ajouter un véhicule</button></div></div><div class="table-scroll"><table><thead><tr><th>Immatriculation</th><th>Véhicule</th><th>Propriétaire</th><th>Km</th><th>Motorisation</th><th>Historique</th><th></th></tr></thead><tbody>${rows || '<tr><td colspan="7"><div class="empty-state">Aucun véhicule trouvé.</div></td></tr>'}</tbody></table></div></section>`;
}

function renderStock() {
  const stock = filterList(data.stock, ['name', 'reference', 'category', 'supplier']);
  const lowCount = data.stock.filter((item) => item.quantity <= item.minimum).length;
  const rows = stock.map((item) => {
    const low = Number(item.quantity) <= Number(item.minimum);
    const width = Math.min(100, Math.round((Number(item.quantity) / Math.max(1, Number(item.minimum) * 2)) * 100));
    return `<tr class="${low ? 'alert-row' : ''}"><td><div class="cell-primary"><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.category)}</small></div></td><td>${escapeHtml(item.reference)}</td><td><div class="stock-level"><span>${Number(item.quantity)} unité${item.quantity > 1 ? 's' : ''}</span><span class="stock-meter ${low ? 'low' : ''}"><span style="width:${width}%"></span></span>${low ? '<span class="stock-alert">Seuil bas</span>' : ''}</div></td><td>${Number(item.minimum)}</td><td>${escapeHtml(item.supplier || '—')}</td><td>${formatCurrency(item.unitPrice)}</td><td class="table-actions"><button title="Ajouter du stock" data-restock="${escapeHtml(item.id)}" aria-label="Réapprovisionner ${escapeHtml(item.name)}">＋</button></td></tr>`;
  }).join('');
  return `${heading('MAGASIN & APPROVISIONNEMENT', 'Stock & fournisseurs', 'Suivez vos pièces, consommables et seuils de réapprovisionnement.', button('Ajouter une référence', 'stock'))}<div class="stats-grid"><article class="stat-card"><div class="stat-head"><span>Références actives</span><span class="stat-icon blue">▦</span></div><div class="stat-value-row"><strong class="stat-value">${data.stock.length}</strong></div><div class="stat-foot">dans votre magasin</div></article><article class="stat-card"><div class="stat-head"><span>Références en alerte</span><span class="stat-icon orange">!</span></div><div class="stat-value-row"><strong class="stat-value">${lowCount}</strong><span class="stat-delta down">À réapprovisionner</span></div><div class="stat-foot">stock inférieur au seuil minimum</div></article><article class="stat-card"><div class="stat-head"><span>Valeur du stock</span><span class="stat-icon green">€</span></div><div class="stat-value-row"><strong class="stat-value">${formatCurrency(data.stock.reduce((sum, item) => sum + Number(item.quantity || 0) * Number(item.unitPrice || 0), 0))}</strong></div><div class="stat-foot">valorisation au prix d’achat</div></article><article class="stat-card"><div class="stat-head"><span>Fournisseurs</span><span class="stat-icon purple">◉</span></div><div class="stat-value-row"><strong class="stat-value">${new Set(data.stock.map((item) => item.supplier).filter(Boolean)).size}</strong></div><div class="stat-foot">partenaires référencés</div></article></div><section class="table-panel" style="margin-top:16px"><div class="table-toolbar"><div class="table-toolbar-left"><strong class="panel-title">Inventaire</strong><span class="result-count">${stock.length} référence${stock.length > 1 ? 's' : ''} · ${lowCount} alerte${lowCount > 1 ? 's' : ''}</span></div><div class="filters"><button class="button button-secondary button-small" data-create="stock"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>Nouvelle référence</button></div></div><div class="table-scroll"><table><thead><tr><th>Pièce / consommable</th><th>Référence</th><th>Quantité disponible</th><th>Seuil min.</th><th>Fournisseur</th><th>Prix d’achat</th><th></th></tr></thead><tbody>${rows || '<tr><td colspan="7"><div class="empty-state">Aucun article trouvé.</div></td></tr>'}</tbody></table></div></section>`;
}

function renderInvoices() {
  const invoices = filterList(data.invoices, ['id', 'orderId', 'status', 'method'], ['clientId']);
  const totalDue = data.invoices.filter((invoice) => invoice.status !== 'Payée').reduce((sum, invoice) => sum + Number(invoice.amount || 0), 0);
  const rows = invoices.map((invoice) => `<tr><td><button class="table-link">${escapeHtml(invoice.id)}</button><div class="cell-primary"><small>Émise le ${formatDate(invoice.date)}</small></div></td><td><div class="cell-primary"><strong>${escapeHtml(getClientName(invoice.clientId))}</strong><small>${escapeHtml(invoice.orderId || 'Facture diverse')}</small></div></td><td>${formatDate(invoice.date, { day: '2-digit', month: 'short', year: 'numeric' })}</td><td><strong>${formatCurrency(invoice.amount)}</strong></td><td>${statusPill(invoice.status)}</td><td>${escapeHtml(invoice.method || '—')}</td><td class="table-actions"><button title="Options" aria-label="Options ${escapeHtml(invoice.id)}">···</button></td></tr>`).join('');
  return `${heading('FINANCES', 'Facturation', 'Émettez vos factures et suivez les règlements clients.', button('Nouvelle facture', 'invoice'))}<div class="stats-grid"><article class="stat-card"><div class="stat-head"><span>Factures émises</span><span class="stat-icon blue">▤</span></div><div class="stat-value-row"><strong class="stat-value">${data.invoices.length}</strong></div><div class="stat-foot">sur la période en cours</div></article><article class="stat-card"><div class="stat-head"><span>Montant à encaisser</span><span class="stat-icon orange">€</span></div><div class="stat-value-row"><strong class="stat-value">${formatCurrency(totalDue)}</strong></div><div class="stat-foot">factures en attente ou en retard</div></article><article class="stat-card"><div class="stat-head"><span>Factures réglées</span><span class="stat-icon green">✓</span></div><div class="stat-value-row"><strong class="stat-value">${data.invoices.filter((invoice) => invoice.status === 'Payée').length}</strong></div><div class="stat-foot">paiements enregistrés</div></article><article class="stat-card"><div class="stat-head"><span>Chiffre d’affaires total</span><span class="stat-icon purple">↗</span></div><div class="stat-value-row"><strong class="stat-value">${formatCurrency(data.invoices.reduce((sum, invoice) => sum + Number(invoice.amount || 0), 0))}</strong></div><div class="stat-foot">toutes factures confondues</div></article></div><section class="table-panel" style="margin-top:16px"><div class="table-toolbar"><div class="table-toolbar-left"><strong class="panel-title">Toutes les factures</strong><span class="result-count">${invoices.length} résultat${invoices.length > 1 ? 's' : ''}</span></div><div class="filters"><button class="button button-secondary button-small" data-create="invoice"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>Créer une facture</button></div></div><div class="table-scroll"><table><thead><tr><th>N° facture</th><th>Client / OR associé</th><th>Date d’émission</th><th>Montant TTC</th><th>Statut</th><th>Mode de règlement</th><th></th></tr></thead><tbody>${rows || '<tr><td colspan="7"><div class="empty-state">Aucune facture trouvée.</div></td></tr>'}</tbody></table></div></section>`;
}

function renderPlanning() {
  const start = new Date(planningStart);
  const days = Array.from({ length: 5 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    const iso = date.toISOString().slice(0, 10);
    const items = data.appointments.filter((item) => item.date === iso && matchesSearch(item, ['service', 'time', 'status'], ['clientId', 'vehicleId'])).sort((a, b) => a.time.localeCompare(b.time));
    return `<article class="day-column"><div class="day-header"><strong>${new Intl.DateTimeFormat('fr-FR', { weekday: 'long' }).format(date)}</strong><small>${formatDate(iso, { day: 'numeric', month: 'long' })} · ${items.length} rendez-vous</small></div><div class="day-cards">${items.map((item, index) => `<div class="appointment-card ${index % 3 === 1 ? 'blue' : index % 3 === 2 ? 'green' : ''}"><strong>${escapeHtml(item.time)} · ${escapeHtml(getClientName(item.clientId))}</strong><small>${escapeHtml(item.service)}<br>${escapeHtml(getVehicleName(item.vehicleId))} · ${escapeHtml(item.status)}</small></div>`).join('') || '<div class="empty-state">Aucun rendez-vous</div>'}</div></article>`;
  }).join('');
  const weekEnd = new Date(start);
  weekEnd.setDate(start.getDate() + 4);
  const range = `Semaine du ${formatDate(start.toISOString().slice(0, 10), { day: 'numeric', month: 'long' })} au ${formatDate(weekEnd.toISOString().slice(0, 10), { day: 'numeric', month: 'long', year: 'numeric' })}`;
  return `${heading('ORGANISATION DE L’ATELIER', 'Planning', 'Visualisez les rendez-vous et organisez les entrées de véhicules.', button('Nouveau rendez-vous', 'appointment'))}<div class="table-toolbar" style="margin-bottom:13px;padding:0;border:0"><span class="result-count">${range}</span><div class="filters"><button class="button button-secondary button-small" type="button" data-week="previous">← Semaine précédente</button><button class="button button-secondary button-small" type="button" data-week="next">Semaine suivante →</button></div></div><div class="planning-grid">${days}</div>`;
}

function renderReports() {
  const completed = data.orders.filter((order) => order.status === 'Terminé').length;
  const active = data.orders.filter((order) => order.status !== 'Terminé').length;
  const totalRevenue = data.invoices.reduce((sum, invoice) => sum + Number(invoice.amount || 0), 0);
  const maxAmount = Math.max(1, ...data.invoices.map((invoice) => Number(invoice.amount) || 0));
  const topServices = [...data.orders].sort((a, b) => Number(b.amount) - Number(a.amount)).slice(0, 4);
  return `${heading('ANALYSE & PILOTAGE', 'Rapports', 'Les indicateurs clés pour suivre la performance de votre atelier.', '<button class="button button-secondary" data-export="report" type="button"><svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>Exporter les données</button>')}<div class="stats-grid"><article class="stat-card"><div class="stat-head"><span>Chiffre d’affaires</span><span class="stat-icon blue">↗</span></div><div class="stat-value-row"><strong class="stat-value">${formatCurrency(totalRevenue)}</strong><span class="stat-delta">+12,8%</span></div><div class="stat-foot">factures enregistrées</div></article><article class="stat-card"><div class="stat-head"><span>Ordres terminés</span><span class="stat-icon green">✓</span></div><div class="stat-value-row"><strong class="stat-value">${completed}</strong></div><div class="stat-foot">sur ${data.orders.length} ordres référencés</div></article><article class="stat-card"><div class="stat-head"><span>En cours</span><span class="stat-icon orange">◷</span></div><div class="stat-value-row"><strong class="stat-value">${active}</strong></div><div class="stat-foot">interventions à finaliser</div></article><article class="stat-card"><div class="stat-head"><span>Temps moyen estimé</span><span class="stat-icon purple">◷</span></div><div class="stat-value-row"><strong class="stat-value">2,4 j</strong></div><div class="stat-foot">calcul indicatif sur la période</div></article></div><div class="report-grid"><article class="panel"><div class="panel-header"><div><h2 class="panel-title">Répartition du chiffre d’affaires</h2><p class="panel-subtitle">Montants des factures enregistrées</p></div></div><div class="metric-list">${topServices.map((order) => `<div class="metric-line"><span>${escapeHtml(order.service)}</span><span class="metric-track"><span style="width:${Math.round(Number(order.amount) / Math.max(1, ...topServices.map((item) => Number(item.amount))) * 100)}%"></span></span><strong>${formatCurrency(order.amount)}</strong></div>`).join('') || '<div class="empty-state">Aucune donnée de facturation.</div>'}</div></article><article class="panel"><div class="panel-header"><div><h2 class="panel-title">État de l’activité</h2><p class="panel-subtitle">Répartition actuelle des ordres</p></div></div><div class="metric-list">${[['En cours', data.orders.filter((order) => order.status === 'En cours').length], ['En attente pièces', data.orders.filter((order) => order.status === 'En attente pièces').length], ['Contrôle qualité', data.orders.filter((order) => order.status === 'Contrôle qualité').length], ['Terminés', completed]].map(([label, count]) => `<div class="metric-line"><span>${label}</span><span class="metric-track"><span style="width:${data.orders.length ? Math.round(count / data.orders.length * 100) : 0}%"></span></span><strong>${count}</strong></div>`).join('')}</div><p class="kpi-note">${active} intervention${active > 1 ? 's' : ''} active${active > 1 ? 's' : ''} · ${data.clients.length} client${data.clients.length > 1 ? 's' : ''} · ${data.vehicles.length} véhicule${data.vehicles.length > 1 ? 's' : ''}</p></article></div>`;
}

function filterList(list, fields, relationFields = []) {
  let filtered = list.filter((item) => matchesSearch(item, fields, relationFields));
  if (activePage === 'orders' && activeFilter !== 'Tous les statuts') filtered = filtered.filter((item) => item.status === activeFilter);
  return filtered;
}

function matchesSearch(item, fields, relationFields = []) {
  if (!searchTerm) return true;
  const text = [...fields.map((field) => item[field]), ...relationFields.map((field) => field === 'clientId' ? getClientName(item[field]) : getVehicleName(item[field]))].join(' ').toLocaleLowerCase('fr');
  return text.includes(searchTerm.toLocaleLowerCase('fr'));
}

const fieldTemplates = {
  order: [
    { name: 'clientId', label: 'Client', type: 'select', options: () => data.clients.map((client) => [client.id, client.name]) },
    { name: 'vehicleId', label: 'Véhicule', type: 'select', options: () => data.vehicles.map((vehicle) => [vehicle.id, `${vehicle.plate} · ${vehicle.make} ${vehicle.model}`]) },
    { name: 'service', label: 'Intervention', placeholder: 'Ex. Révision générale' },
    { name: 'technician', label: 'Technicien', placeholder: 'Nom du technicien' },
    { name: 'amount', label: 'Montant TTC (€)', type: 'number', min: '0' },
    { name: 'dueDate', label: 'Date prévue', type: 'date' },
    { name: 'status', label: 'Statut', type: 'select', options: () => ['À planifier', 'En cours', 'En attente pièces', 'Contrôle qualité', 'Terminé'].map((status) => [status, status]) }
  ],
  client: [
    { name: 'name', label: 'Nom complet', placeholder: 'Ex. Camille Durand', required: true },
    { name: 'company', label: 'Société', placeholder: 'Facultatif' },
    { name: 'phone', label: 'Téléphone', type: 'tel', placeholder: '06 00 00 00 00' },
    { name: 'email', label: 'Adresse e-mail', type: 'email', placeholder: 'nom@exemple.fr' },
    { name: 'city', label: 'Ville', placeholder: 'Ville' }
  ],
  vehicle: [
    { name: 'clientId', label: 'Propriétaire', type: 'select', options: () => data.clients.map((client) => [client.id, client.name]) },
    { name: 'plate', label: 'Immatriculation', placeholder: 'AA-123-BB', required: true },
    { name: 'make', label: 'Marque', placeholder: 'Ex. Renault', required: true },
    { name: 'model', label: 'Modèle', placeholder: 'Ex. Clio V', required: true },
    { name: 'year', label: 'Année', type: 'number', min: '1900', max: '2100' },
    { name: 'mileage', label: 'Kilométrage', type: 'number', min: '0' },
    { name: 'fuel', label: 'Motorisation', placeholder: 'Essence, diesel, hybride…' },
    { name: 'color', label: 'Couleur', placeholder: 'Couleur' }
  ],
  stock: [
    { name: 'name', label: 'Désignation', placeholder: 'Nom de la pièce', required: true },
    { name: 'reference', label: 'Référence', placeholder: 'Référence fournisseur', required: true },
    { name: 'category', label: 'Catégorie', placeholder: 'Ex. Freinage' },
    { name: 'quantity', label: 'Quantité disponible', type: 'number', min: '0', required: true },
    { name: 'minimum', label: 'Seuil minimum', type: 'number', min: '0', required: true },
    { name: 'unitPrice', label: 'Prix d’achat (€)', type: 'number', min: '0', step: '0.01' },
    { name: 'supplier', label: 'Fournisseur', placeholder: 'Nom du fournisseur' }
  ],
  invoice: [
    { name: 'clientId', label: 'Client', type: 'select', options: () => data.clients.map((client) => [client.id, client.name]) },
    { name: 'orderId', label: 'Ordre de réparation associé', type: 'select', options: () => [['', 'Sans OR associé'], ...data.orders.map((order) => [order.id, `${order.id} · ${order.service}`])] },
    { name: 'amount', label: 'Montant TTC (€)', type: 'number', min: '0', required: true },
    { name: 'date', label: 'Date d’émission', type: 'date', required: true },
    { name: 'status', label: 'Statut', type: 'select', options: () => ['En attente', 'Payée', 'En retard'].map((status) => [status, status]) },
    { name: 'method', label: 'Mode de règlement', type: 'select', options: () => ['Virement', 'Carte bancaire', 'Espèces', 'Chèque', 'Mobile money'].map((method) => [method, method]) }
  ],
  appointment: [
    { name: 'clientId', label: 'Client', type: 'select', options: () => data.clients.map((client) => [client.id, client.name]) },
    { name: 'vehicleId', label: 'Véhicule', type: 'select', options: () => data.vehicles.map((vehicle) => [vehicle.id, `${vehicle.plate} · ${vehicle.make} ${vehicle.model}`]) },
    { name: 'service', label: 'Motif du rendez-vous', placeholder: 'Ex. Révision', required: true },
    { name: 'date', label: 'Date', type: 'date', required: true },
    { name: 'time', label: 'Heure', type: 'time', required: true },
    { name: 'status', label: 'Statut', type: 'select', options: () => ['Confirmé', 'À confirmer'].map((status) => [status, status]) }
  ]
};

const modalTitles = { order: 'Créer un ordre de réparation', client: 'Ajouter un client', vehicle: 'Ajouter un véhicule', stock: 'Ajouter une référence au stock', invoice: 'Créer une facture', appointment: 'Planifier un rendez-vous' };

function openModal(type) {
  const fields = fieldTemplates[type];
  if (!fields) return;
  if ((type === 'order' || type === 'vehicle' || type === 'invoice' || type === 'appointment') && data.clients.length === 0) {
    showToast('Ajoutez d’abord un client pour continuer.');
    return;
  }
  if (type === 'order' && data.vehicles.length === 0) {
    showToast('Ajoutez d’abord un véhicule pour créer un ordre.');
    return;
  }
  const backdrop = document.getElementById('modal-backdrop');
  document.getElementById('modal-title').textContent = modalTitles[type];
  document.getElementById('submit-label').textContent = type === 'order' ? 'Créer l’ordre' : 'Enregistrer';
  document.getElementById('modal-fields').innerHTML = fields.map((field) => {
    const inputId = `field-${field.name}`;
    const fullWidth = ['service', 'name', 'company', 'supplier'].includes(field.name) ? ' full-width' : '';
    let control;
    if (field.type === 'select') {
      control = `<select id="${inputId}" name="${field.name}" ${field.required ? 'required' : ''}>${field.options().map(([value, label]) => `<option value="${escapeHtml(value)}">${escapeHtml(label)}</option>`).join('')}</select>`;
    } else {
      const value = field.name === 'date' ? new Date().toISOString().slice(0, 10) : '';
      control = `<input id="${inputId}" name="${field.name}" type="${field.type || 'text'}" ${value ? `value="${value}"` : ''} ${field.placeholder ? `placeholder="${escapeHtml(field.placeholder)}"` : ''} ${field.min ? `min="${field.min}"` : ''} ${field.max ? `max="${field.max}"` : ''} ${field.step ? `step="${field.step}"` : ''} ${field.required ? 'required' : ''} />`;
    }
    return `<div class="form-field${fullWidth}"><label for="${inputId}">${escapeHtml(field.label)}</label>${control}</div>`;
  }).join('');
  document.getElementById('record-form').dataset.type = type;
  backdrop.hidden = false;
  const firstInput = document.querySelector('#modal-fields input, #modal-fields select');
  firstInput?.focus();
}

function closeModal() {
  document.getElementById('modal-backdrop').hidden = true;
  document.getElementById('record-form').reset();
}

function nextId(prefix, collection) {
  const year = new Date().getFullYear();
  const serial = collection.reduce((highest, item) => {
    const match = String(item.id).match(new RegExp(`^${prefix}-${year}-(\\d+)$`));
    return match ? Math.max(highest, Number(match[1])) : highest;
  }, 0) + 1;
  return `${prefix}-${year}-${String(serial).padStart(3, '0')}`;
}

async function saveForm(form) {
  const type = form.dataset.type;
  const formData = Object.fromEntries(new FormData(form).entries());
  let successMessage = 'Modifications enregistrées.';
  if (type === 'order') {
    const id = nextId('OR', data.orders);
    const order = { ...formData, id, amount: Number(formData.amount || 0), progress: formData.status === 'Terminé' ? 100 : 0, date: new Date().toISOString().slice(0, 10) };
    data.orders.unshift(order);
    successMessage = `Ordre ${id} créé.`;
  } else if (type === 'client') {
    data.clients.unshift({ ...formData, id: `C-${Date.now().toString().slice(-6)}`, createdAt: new Date().toISOString().slice(0, 10) });
    successMessage = 'Fiche client créée.';
  } else if (type === 'vehicle') {
    data.vehicles.unshift({ ...formData, id: `V-${Date.now().toString().slice(-6)}`, year: Number(formData.year || 0), mileage: Number(formData.mileage || 0), plate: formData.plate.toUpperCase() });
    successMessage = 'Véhicule ajouté au parc.';
  } else if (type === 'stock') {
    data.stock.unshift({ ...formData, id: `ST-${Date.now().toString().slice(-5)}`, quantity: Number(formData.quantity || 0), minimum: Number(formData.minimum || 0), unitPrice: Number(formData.unitPrice || 0) });
    successMessage = 'Référence ajoutée au stock.';
  } else if (type === 'invoice') {
    const id = nextId('FAC', data.invoices);
    data.invoices.unshift({ ...formData, id, amount: Number(formData.amount || 0), orderId: formData.orderId || '' });
    successMessage = `Facture ${id} créée.`;
  } else if (type === 'appointment') {
    data.appointments.push({ ...formData, id: `RDV-${Date.now().toString().slice(-5)}` });
    successMessage = 'Rendez-vous ajouté au planning.';
  }
  const savedTo = await saveData();
  closeModal();
  render();
  if (savedTo === 'database') showToast(successMessage);
}

function showToast(message) {
  const region = document.getElementById('toast-region');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  region.append(toast);
  window.setTimeout(() => toast.remove(), 3200);
}

async function updateOrderStatus(id, status) {
  const order = data.orders.find((item) => item.id === id);
  if (!order) return;
  order.status = status;
  if (status === 'Terminé') order.progress = 100;
  else if (order.progress === 100) order.progress = 90;
  const savedTo = await saveData();
  render();
  if (savedTo === 'database') showToast(`Statut de ${id} mis à jour.`);
}

async function restockItem(id) {
  const item = data.stock.find((entry) => entry.id === id);
  if (!item) return;
  const amount = window.prompt(`Combien d’unités ajouter à « ${item.name} » ?`, String(Math.max(1, item.minimum - item.quantity + 1)));
  if (amount === null) return;
  const quantity = Number(amount);
  if (!Number.isInteger(quantity) || quantity <= 0) {
    showToast('Saisissez un nombre entier supérieur à zéro.');
    return;
  }
  item.quantity = Number(item.quantity) + quantity;
  const savedTo = await saveData();
  render();
  const message = `${quantity} unité${quantity > 1 ? 's' : ''} ajoutée${quantity > 1 ? 's' : ''} au stock.`;
  if (savedTo === 'database') showToast(message);
}

function exportData(type) {
  const collection = type === 'clients' ? data.clients : type === 'report' ? data.invoices : [];
  const rows = type === 'clients' ? [['Nom', 'Société', 'Téléphone', 'Email', 'Ville'], ...collection.map(({ name, company, phone, email, city }) => [name, company, phone, email, city])] : [['Facture', 'Client', 'Date', 'Montant TTC', 'Statut'], ...collection.map((item) => [item.id, getClientName(item.clientId), item.date, item.amount, item.status])];
  const csv = `\uFEFF${rows.map((row) => row.map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(';')).join('\r\n')}`;
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = type === 'clients' ? 'atelierpro-clients.csv' : 'atelierpro-factures.csv';
  link.click();
  URL.revokeObjectURL(url);
  showToast('Export CSV téléchargé.');
}

document.addEventListener('click', (event) => {
  if (event.target.closest('[data-auth-retry]')) {
    void initializeApp();
    return;
  }
  if (event.target.closest('[data-logout]')) {
    void logout();
    return;
  }
  const pageLink = event.target.closest('[data-page]');
  if (pageLink) {
    event.preventDefault();
    activePage = pageLink.dataset.page;
    activeFilter = 'Tous les statuts';
    searchTerm = '';
    document.getElementById('global-search').value = '';
    document.getElementById('sidebar').classList.remove('open');
    render();
    return;
  }
  const createButton = event.target.closest('[data-create]');
  if (createButton) {
    openModal(createButton.dataset.create);
    return;
  }
  const restockButton = event.target.closest('[data-restock]');
  if (restockButton) {
    void restockItem(restockButton.dataset.restock);
    return;
  }
  const exportButton = event.target.closest('[data-export]');
  if (exportButton) {
    exportData(exportButton.dataset.export);
    return;
  }
  const weekButton = event.target.closest('[data-week]');
  if (weekButton) {
    planningStart.setDate(planningStart.getDate() + (weekButton.dataset.week === 'next' ? 7 : -7));
    render();
    return;
  }
  if (event.target.closest('.modal-close, .modal-cancel') || event.target.id === 'modal-backdrop') closeModal();
});

document.addEventListener('change', (event) => {
  if (event.target.id === 'status-filter') {
    activeFilter = event.target.value;
    render();
  }
  if (event.target.matches('[data-update-order]')) void updateOrderStatus(event.target.dataset.updateOrder, event.target.value);
});

document.getElementById('global-search').addEventListener('input', (event) => {
  searchTerm = event.target.value.trim();
  const cursorStart = event.target.selectionStart;
  const cursorEnd = event.target.selectionEnd;
  render();
  const searchInput = document.getElementById('global-search');
  searchInput.focus();
  searchInput.setSelectionRange(cursorStart, cursorEnd);
});
document.getElementById('record-form').addEventListener('submit', (event) => {
  event.preventDefault();
  void saveForm(event.currentTarget);
});
document.getElementById('auth-screen').addEventListener('submit', (event) => {
  if (event.target.matches('#auth-form')) {
    event.preventDefault();
    void submitAuthentication(event.target);
  }
});
document.getElementById('mobile-menu').addEventListener('click', () => document.getElementById('sidebar').classList.toggle('open'));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeModal();
    document.getElementById('sidebar').classList.remove('open');
  }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    document.getElementById('global-search').focus();
  }
});

try {
  localStorage.removeItem('atelierpro-data-v1');
} catch (error) {
  console.warn('Le cache de démonstration local n’a pas pu être supprimé.', error);
}
void initializeApp();

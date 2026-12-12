const DB_KEY = 'shree_anna_loyalty_db_v1';
const SESSION_CUSTOMER_KEY = 'shree_anna_current_customer_phone';
const CELEBRATED_REWARDS_KEY = 'shree_anna_celebrated_rewards_v1';

export const MENU_CATEGORIES = ['MILLET DOSA', 'MILLET IDLY', 'VADA', 'BEVERAGES'];

const INITIAL_MENU = [
  // MILLET DOSA
  { id: 'millet-plain-dosa', name: 'Millet Plain Dosa', category: 'MILLET DOSA', price: 50, veg: true, visible: true, stampEligible: true },
  { id: 'millet-karam-dosa', name: 'Millet Karam Dosa', category: 'MILLET DOSA', price: 55, veg: true, visible: true, stampEligible: true },
  { id: 'millet-masala-dosa', name: 'Millet Masala Dosa', category: 'MILLET DOSA', price: 50, veg: true, visible: true, stampEligible: true },
  { id: 'millet-onion-dosa', name: 'Millet Onion Dosa', category: 'MILLET DOSA', price: 60, veg: true, visible: true, stampEligible: true },
  { id: 'millet-ghee-karam-dosa', name: 'Millet Ghee Karam Dosa', category: 'MILLET DOSA', price: 70, veg: true, visible: true, stampEligible: true },
  { id: 'millet-onion-uttapam', name: 'Millet Onion Uttapam', category: 'MILLET DOSA', price: 70, veg: true, visible: true, stampEligible: true },
  { id: 'millet-upma-dosa', name: 'Millet Upma Dosa', category: 'MILLET DOSA', price: 70, veg: true, visible: true, stampEligible: true },
  { id: 'millet-special-dosa', name: 'Millet Special Dosa', category: 'MILLET DOSA', price: 80, veg: true, visible: true, stampEligible: true },
  { id: 'millet-paneer-dosa', name: 'Millet Paneer Dosa', category: 'MILLET DOSA', price: 100, veg: true, visible: true, stampEligible: true },
  { id: 'millet-palak-paneer-dosa', name: 'Millet Palak Paneer Dosa', category: 'MILLET DOSA', price: 100, veg: true, visible: true, stampEligible: true },

  // MILLET IDLY
  { id: 'millet-thattu-idly', name: 'Millet Thattu Idly', category: 'MILLET IDLY', price: 60, veg: true, visible: true, stampEligible: true },
  { id: 'millet-single-idly', name: 'Millet Single Idly', category: 'MILLET IDLY', price: 20, veg: true, visible: true, stampEligible: true },
  { id: 'millet-idly-2', name: 'Millet Idly (2)', category: 'MILLET IDLY', price: 40, veg: true, visible: true, stampEligible: true },
  { id: 'millet-idly', name: 'Millet Idly', category: 'MILLET IDLY', price: 60, veg: true, visible: true, stampEligible: true },
  { id: 'millet-sambar-idly', name: 'Millet Sambar Idly', category: 'MILLET IDLY', price: 65, veg: true, visible: true, stampEligible: true },
  { id: 'millet-tawa-idly', name: 'Millet Tawa Idly', category: 'MILLET IDLY', price: 80, veg: true, visible: true, stampEligible: true },
  { id: 'millet-paneer-tawa-idly', name: 'Millet Paneer Tawa Idly', category: 'MILLET IDLY', price: 100, veg: true, visible: true, stampEligible: true },
  { id: 'millet-chitti-idly', name: 'Millet Chitti Idly', category: 'MILLET IDLY', price: 60, veg: true, visible: true, stampEligible: true },

  // VADA
  { id: 'single-vada', name: 'Single Vada', category: 'VADA', price: 30, veg: true, visible: true, stampEligible: true },
  { id: 'vada', name: 'Vada', category: 'VADA', price: 60, veg: true, visible: true, stampEligible: true },
  { id: 'sambar-vada', name: 'Sambar Vada', category: 'VADA', price: 70, veg: true, visible: true, stampEligible: true },
  { id: 'ragi-idly-vada', name: 'Ragi Idly Vada', category: 'VADA', price: 70, veg: true, visible: true, stampEligible: true },
  { id: 'jowar-idly-vada', name: 'Jowar Idly Vada', category: 'VADA', price: 70, veg: true, visible: true, stampEligible: true },
  { id: 'multi-millet-idly-vada', name: 'Multi Millet Idly Vada', category: 'VADA', price: 70, veg: true, visible: true, stampEligible: true },
  { id: 'tawa-vada', name: 'Tawa Vada', category: 'VADA', price: 80, veg: true, visible: true, stampEligible: true },

  // BEVERAGES
  { id: 'ambali-spiced', name: 'Ambali (Spiced)', category: 'BEVERAGES', price: 30, veg: true, visible: true, stampEligible: true },
  { id: 'ashwagandha-health-millet', name: 'Ashwagandha Health Millet', category: 'BEVERAGES', price: 25, veg: true, visible: true, stampEligible: true },
  { id: 'bellam-coffee', name: 'Bellam Coffee', category: 'BEVERAGES', price: 20, veg: true, visible: true, stampEligible: true },
  { id: 'desi-cow-butter-milk', name: 'Desi Cow Butter Milk', category: 'BEVERAGES', price: 20, veg: true, visible: true, stampEligible: true },
  { id: 'lassi', name: 'Lassi', category: 'BEVERAGES', price: 30, veg: true, visible: true, stampEligible: true },
  { id: 'raagimalt', name: 'Raagimalt', category: 'BEVERAGES', price: 20, veg: true, visible: true, stampEligible: true },
  { id: 'water-bottle-1000ml', name: 'Water Bottle 1000 ml', category: 'BEVERAGES', price: 20, veg: true, visible: true, stampEligible: false },
  { id: 'water-bottle-500ml', name: 'Water Bottle 500 ml', category: 'BEVERAGES', price: 10, veg: true, visible: true, stampEligible: false },
];

function daysAgoIso(days, hour = 9, minute = 15) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
}

function buildSeedDb() {
  const customers = [
    {
      id: 'cust-demo-9999999999',
      name: 'Demo Customer',
      phone: '9999999999',
      points: 80,
      stamps: {
        'millet-plain-dosa': 3,
      },
      unlockedRewards: [],
      redeemedRewards: [],
      visitCount: 6,
      totalSpent: 410,
      isDemo: true,
      createdAt: daysAgoIso(22, 8, 30),
      lastVisitAt: daysAgoIso(1, 9, 10),
    },
    {
      id: 'cust-ananya-9876543210',
      name: 'Ananya Rao',
      phone: '9876543210',
      points: 25,
      stamps: {
        'millet-sambar-idly': 4,
        'bellam-coffee': 2,
      },
      unlockedRewards: [
        {
          id: 'rew-demo-ananya-1',
          type: 'points',
          title: 'Free Item up to ₹60',
          subtitle: 'Unlocked via 100 Loyalty Points (Demo)',
          maxValue: 60,
          unlockedAt: daysAgoIso(1, 18, 40),
          redeemed: false,
        },
      ],
      redeemedRewards: [
        {
          id: 'rew-demo-ananya-old',
          type: 'stamp',
          itemId: 'bellam-coffee',
          itemName: 'Bellam Coffee',
          title: 'Free Bellam Coffee',
          subtitle: '5/5 Stamp Card Completed',
          unlockedAt: daysAgoIso(12, 8, 0),
          redeemedAt: daysAgoIso(10, 8, 15),
          redeemed: true,
        },
      ],
      visitCount: 8,
      totalSpent: 720,
      isDemo: true,
      createdAt: daysAgoIso(30, 10, 0),
      lastVisitAt: daysAgoIso(0, 8, 45),
    },
    {
      id: 'cust-karthik-9123456789',
      name: 'Karthik Reddy',
      phone: '9123456789',
      points: 45,
      stamps: {
        'millet-masala-dosa': 2,
        'sambar-vada': 3,
      },
      unlockedRewards: [],
      redeemedRewards: [],
      visitCount: 3,
      totalSpent: 320,
      isDemo: true,
      createdAt: daysAgoIso(14, 17, 20),
      lastVisitAt: daysAgoIso(2, 19, 5),
    },
  ];

  const visits = [
    // Demo Customer 6 past visits (includes 3x Millet Plain Dosa for 3/5 stamps + other items summing cleanly)
    {
      id: 'vis-demo-1',
      customerPhone: '9999999999',
      customerName: 'Demo Customer',
      items: [
        { itemId: 'millet-plain-dosa', name: 'Millet Plain Dosa', qty: 1, price: 50 },
        { itemId: 'bellam-coffee', name: 'Bellam Coffee', qty: 1, price: 20 },
      ],
      totalAmount: 70,
      pointsEarned: 7,
      stampsEarned: [{ itemId: 'millet-plain-dosa', name: 'Millet Plain Dosa', count: 1 }],
      createdAt: daysAgoIso(18, 8, 45),
      isDemo: true,
    },
    {
      id: 'vis-demo-2',
      customerPhone: '9999999999',
      customerName: 'Demo Customer',
      items: [
        { itemId: 'millet-idly-2', name: 'Millet Idly (2)', qty: 1, price: 40 },
        { itemId: 'single-vada', name: 'Single Vada', qty: 1, price: 30 },
      ],
      totalAmount: 70,
      pointsEarned: 7,
      stampsEarned: [],
      createdAt: daysAgoIso(14, 9, 20),
      isDemo: true,
    },
    {
      id: 'vis-demo-3',
      customerPhone: '9999999999',
      customerName: 'Demo Customer',
      items: [
        { itemId: 'millet-plain-dosa', name: 'Millet Plain Dosa', qty: 1, price: 50 },
      ],
      totalAmount: 50,
      pointsEarned: 5,
      stampsEarned: [{ itemId: 'millet-plain-dosa', name: 'Millet Plain Dosa', count: 1 }],
      createdAt: daysAgoIso(10, 8, 55),
      isDemo: true,
    },
    {
      id: 'vis-demo-4',
      customerPhone: '9999999999',
      customerName: 'Demo Customer',
      items: [
        { itemId: 'millet-masala-dosa', name: 'Millet Masala Dosa', qty: 1, price: 50 },
        { itemId: 'raagimalt', name: 'Raagimalt', qty: 1, price: 20 },
      ],
      totalAmount: 70,
      pointsEarned: 7,
      stampsEarned: [],
      createdAt: daysAgoIso(6, 17, 30),
      isDemo: true,
    },
    {
      id: 'vis-demo-5',
      customerPhone: '9999999999',
      customerName: 'Demo Customer',
      items: [
        { itemId: 'ragi-idly-vada', name: 'Ragi Idly Vada', qty: 1, price: 70 },
        { itemId: 'desi-cow-butter-milk', name: 'Desi Cow Butter Milk', qty: 1, price: 20 },
      ],
      totalAmount: 90,
      pointsEarned: 9,
      stampsEarned: [],
      createdAt: daysAgoIso(3, 13, 15),
      isDemo: true,
    },
    {
      id: 'vis-demo-6',
      customerPhone: '9999999999',
      customerName: 'Demo Customer',
      items: [
        { itemId: 'millet-plain-dosa', name: 'Millet Plain Dosa', qty: 1, price: 50 },
      ],
      totalAmount: 50,
      pointsEarned: 5,
      stampsEarned: [{ itemId: 'millet-plain-dosa', name: 'Millet Plain Dosa', count: 1 }],
      createdAt: daysAgoIso(1, 9, 10),
      isDemo: true,
    },

    // Ananya recent visits
    {
      id: 'vis-ananya-1',
      customerPhone: '9876543210',
      customerName: 'Ananya Rao',
      items: [
        { itemId: 'millet-sambar-idly', name: 'Millet Sambar Idly', qty: 1, price: 65 },
        { itemId: 'bellam-coffee', name: 'Bellam Coffee', qty: 1, price: 20 },
      ],
      totalAmount: 85,
      pointsEarned: 8,
      stampsEarned: [
        { itemId: 'millet-sambar-idly', name: 'Millet Sambar Idly', count: 1 },
        { itemId: 'bellam-coffee', name: 'Bellam Coffee', count: 1 },
      ],
      createdAt: daysAgoIso(0, 8, 45),
      isDemo: true,
    },
    {
      id: 'vis-ananya-2',
      customerPhone: '9876543210',
      customerName: 'Ananya Rao',
      items: [
        { itemId: 'millet-sambar-idly', name: 'Millet Sambar Idly', qty: 1, price: 65 },
      ],
      totalAmount: 65,
      pointsEarned: 6,
      stampsEarned: [{ itemId: 'millet-sambar-idly', name: 'Millet Sambar Idly', count: 1 }],
      createdAt: daysAgoIso(1, 18, 40),
      isDemo: true,
    },

    // Karthik recent visits
    {
      id: 'vis-karthik-1',
      customerPhone: '9123456789',
      customerName: 'Karthik Reddy',
      items: [
        { itemId: 'millet-masala-dosa', name: 'Millet Masala Dosa', qty: 1, price: 50 },
        { itemId: 'sambar-vada', name: 'Sambar Vada', qty: 1, price: 70 },
      ],
      totalAmount: 120,
      pointsEarned: 12,
      stampsEarned: [
        { itemId: 'millet-masala-dosa', name: 'Millet Masala Dosa', count: 1 },
        { itemId: 'sambar-vada', name: 'Sambar Vada', count: 1 },
      ],
      createdAt: daysAgoIso(2, 19, 5),
      isDemo: true,
    },
    {
      id: 'vis-karthik-2',
      customerPhone: '9123456789',
      customerName: 'Karthik Reddy',
      items: [
        { itemId: 'sambar-vada', name: 'Sambar Vada', qty: 2, price: 70 },
      ],
      totalAmount: 140,
      pointsEarned: 14,
      stampsEarned: [{ itemId: 'sambar-vada', name: 'Sambar Vada', count: 2 }],
      createdAt: daysAgoIso(5, 18, 10),
      isDemo: true,
    },
  ];

  const offers = [
    {
      id: 'offer-weekday-combo',
      title: 'Weekday Evening Combo: Idly + Vada',
      description: 'Millet Idly (2) + Single Vada combo at a special demo price. (Editable in Admin)',
      priceTag: '₹59 (Demo Price)',
      validity: 'Mon–Fri • 4:00 PM – 7:00 PM',
      limitedTime: true,
      active: true,
      isDemo: true,
      createdAt: daysAgoIso(7, 10, 0),
    },
    {
      id: 'offer-bring-friend',
      title: 'Bring a friend, get a free Bellam Coffee',
      description: 'Introduce a friend to Shree Anna millet tiffins and enjoy a complimentary Bellam Coffee.',
      priceTag: 'Free Bellam Coffee',
      validity: 'Valid all week on dine-in orders',
      limitedTime: true,
      active: true,
      isDemo: true,
      createdAt: daysAgoIso(5, 10, 0),
    },
  ];

  const rules = {
    stampsNeeded: 5,
    pointsPerStep: 1,
    rupeesPerStep: 10,
    pointsNeeded: 100,
    maxRewardValue: 60,
  };

  const auditLog = [
    {
      id: 'log-seed-1',
      timestamp: daysAgoIso(1, 9, 10),
      action: 'VISIT_ADDED',
      actor: 'Staff',
      customerPhone: '9999999999',
      customerName: 'Demo Customer',
      summary: 'Added visit (₹50): 1x Millet Plain Dosa → +5 pts, Millet Plain Dosa stamp 3/5',
    },
    {
      id: 'log-seed-2',
      timestamp: daysAgoIso(1, 18, 40),
      action: 'REWARD_UNLOCKED',
      actor: 'System',
      customerPhone: '9876543210',
      customerName: 'Ananya Rao',
      summary: 'Unlocked "Free Item up to ₹60" via 100 Loyalty Points',
    },
    {
      id: 'log-seed-3',
      timestamp: daysAgoIso(0, 8, 45),
      action: 'VISIT_ADDED',
      actor: 'Staff',
      customerPhone: '9876543210',
      customerName: 'Ananya Rao',
      summary: 'Added visit (₹85): Millet Sambar Idly + Bellam Coffee → +8 pts',
    },
  ];

  return {
    version: 1,
    isDemoSeeded: true,
    adminPin: '1234',
    rules,
    menu: INITIAL_MENU,
    offers,
    customers,
    visits,
    auditLog,
  };
}

function readDb() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (!raw) {
      const seed = buildSeedDb();
      localStorage.setItem(DB_KEY, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.menu) || !Array.isArray(parsed.customers)) {
      const seed = buildSeedDb();
      localStorage.setItem(DB_KEY, JSON.stringify(seed));
      return seed;
    }
    return parsed;
  } catch {
    const seed = buildSeedDb();
    try {
      localStorage.setItem(DB_KEY, JSON.stringify(seed));
    } catch {
      // ignore storage quota issues in memory fallback
    }
    return seed;
  }
}

function writeDb(db) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

export function normalizePhone(input) {
  if (!input) return '';
  const cleaned = String(input).trim();
  const qrMatch = cleaned.match(/SHREEANNA:(\d{10})/i);
  if (qrMatch) return qrMatch[1];
  const digits = cleaned.replace(/\D/g, '');
  if (digits.length > 10 && digits.startsWith('91')) {
    return digits.slice(-10);
  }
  return digits.slice(0, 10);
}

export function validatePhone(phone) {
  return /^[6-9]\d{9}$|^\d{10}$/.test(normalizePhone(phone)) && normalizePhone(phone).length === 10;
}

function makeId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

// --- Customer Auth & Session ---

export async function getCurrentCustomer() {
  const phone = localStorage.getItem(SESSION_CUSTOMER_KEY);
  if (!phone) return null;
  return getCustomer(phone);
}

export async function loginCustomer({ name, phone }) {
  const cleanPhone = normalizePhone(phone);
  if (cleanPhone.length !== 10) {
    throw new Error('Please enter a valid 10-digit mobile number.');
  }
  const cleanName = String(name || '').trim();
  const db = readDb();
  let customer = db.customers.find((c) => c.phone === cleanPhone);

  if (!customer) {
    if (!cleanName || cleanName.length < 2) {
      throw new Error('Please enter your name (at least 2 characters).');
    }
    customer = {
      id: `cust-${cleanPhone}`,
      name: cleanName,
      phone: cleanPhone,
      points: 0,
      stamps: {},
      unlockedRewards: [],
      redeemedRewards: [],
      visitCount: 0,
      totalSpent: 0,
      isDemo: false,
      createdAt: new Date().toISOString(),
      lastVisitAt: null,
    };
    db.customers.push(customer);
    db.auditLog.unshift({
      id: makeId('log'),
      timestamp: new Date().toISOString(),
      action: 'CUSTOMER_JOINED',
      actor: 'Customer',
      customerPhone: customer.phone,
      customerName: customer.name,
      summary: `New customer registered: ${customer.name} (${customer.phone})`,
    });
    writeDb(db);
  } else if (cleanName && cleanName.length >= 2 && customer.name !== cleanName && !customer.isDemo) {
    customer.name = cleanName;
    writeDb(db);
  }

  localStorage.setItem(SESSION_CUSTOMER_KEY, customer.phone);
  return { ...customer };
}

export async function loginDemoCustomer() {
  const db = readDb();
  let demo = db.customers.find((c) => c.phone === '9999999999');
  if (!demo) {
    const seed = buildSeedDb();
    demo = seed.customers[0];
    db.customers.unshift(demo);
    writeDb(db);
  }
  localStorage.setItem(SESSION_CUSTOMER_KEY, demo.phone);
  return { ...demo };
}

export async function logoutCustomer() {
  localStorage.removeItem(SESSION_CUSTOMER_KEY);
  return true;
}

export async function getCustomer(phoneOrQr) {
  const cleanPhone = normalizePhone(phoneOrQr);
  if (!cleanPhone) return null;
  const db = readDb();
  const customer = db.customers.find((c) => c.phone === cleanPhone);
  return customer ? { ...customer } : null;
}

export async function searchCustomers(query) {
  const db = readDb();
  const q = String(query || '').trim().toLowerCase();
  if (!q) return [...db.customers].sort((a, b) => (b.lastVisitAt || '').localeCompare(a.lastVisitAt || ''));
  const normalized = normalizePhone(q);
  return db.customers.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.phone.includes(q) ||
      (normalized && c.phone.includes(normalized))
  );
}

export async function getCustomerHistory(phone) {
  const cleanPhone = normalizePhone(phone);
  const db = readDb();
  const customer = db.customers.find((c) => c.phone === cleanPhone);
  const visits = db.visits
    .filter((v) => v.customerPhone === cleanPhone)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return {
    visits,
    redeemedRewards: customer ? [...(customer.redeemedRewards || [])].sort((a, b) => (b.redeemedAt || '').localeCompare(a.redeemedAt || '')) : [],
    unlockedRewards: customer ? [...(customer.unlockedRewards || [])] : [],
  };
}

// --- Celebrated Rewards Tracking (UI helper stored locally) ---

export function getUncelebratedRewards(customer) {
  if (!customer || !customer.unlockedRewards?.length) return [];
  try {
    const raw = localStorage.getItem(CELEBRATED_REWARDS_KEY);
    const celebrated = raw ? JSON.parse(raw) : [];
    return customer.unlockedRewards.filter((r) => !r.redeemed && !celebrated.includes(r.id));
  } catch {
    return customer.unlockedRewards.filter((r) => !r.redeemed);
  }
}

export function markRewardsCelebrated(rewardIds) {
  try {
    const raw = localStorage.getItem(CELEBRATED_REWARDS_KEY);
    const celebrated = raw ? JSON.parse(raw) : [];
    const next = Array.from(new Set([...celebrated, ...rewardIds]));
    localStorage.setItem(CELEBRATED_REWARDS_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
}

// --- Menu & Offers & Rules ---

export async function getMenu({ includeHidden = false } = {}) {
  const db = readDb();
  return db.menu.filter((item) => includeHidden || item.visible);
}

export async function updateMenuItem(itemId, updates) {
  const db = readDb();
  const idx = db.menu.findIndex((m) => m.id === itemId);
  if (idx === -1) throw new Error('Menu item not found');
  const prev = db.menu[idx];
  const nextPrice = updates.price !== undefined ? Math.max(1, Number(updates.price) || prev.price) : prev.price;
  const nextVisible = updates.visible !== undefined ? Boolean(updates.visible) : prev.visible;
  db.menu[idx] = { ...prev, price: nextPrice, visible: nextVisible };

  db.auditLog.unshift({
    id: makeId('log'),
    timestamp: new Date().toISOString(),
    action: 'MENU_UPDATED',
    actor: 'Admin',
    summary: `Updated "${prev.name}": ₹${nextPrice}, ${nextVisible ? 'Visible' : 'Hidden'}`,
  });
  writeDb(db);
  return db.menu[idx];
}

export async function getOffers({ includeExpired = false } = {}) {
  const db = readDb();
  return db.offers.filter((o) => includeExpired || o.active);
}

export async function saveOffer(offerData) {
  const db = readDb();
  if (!offerData.title || !offerData.title.trim()) {
    throw new Error('Offer title is required.');
  }
  const now = new Date().toISOString();
  if (offerData.id) {
    const idx = db.offers.findIndex((o) => o.id === offerData.id);
    if (idx === -1) throw new Error('Offer not found');
    db.offers[idx] = {
      ...db.offers[idx],
      title: offerData.title.trim(),
      description: String(offerData.description || '').trim(),
      priceTag: String(offerData.priceTag || '').trim(),
      validity: String(offerData.validity || 'Limited period').trim(),
      limitedTime: offerData.limitedTime !== undefined ? Boolean(offerData.limitedTime) : true,
      active: offerData.active !== undefined ? Boolean(offerData.active) : true,
      updatedAt: now,
    };
    db.auditLog.unshift({
      id: makeId('log'),
      timestamp: now,
      action: 'OFFER_SAVED',
      actor: 'Admin',
      summary: `Edited offer: "${db.offers[idx].title}"`,
    });
    writeDb(db);
    return db.offers[idx];
  } else {
    const created = {
      id: makeId('offer'),
      title: offerData.title.trim(),
      description: String(offerData.description || '').trim(),
      priceTag: String(offerData.priceTag || '').trim(),
      validity: String(offerData.validity || 'Limited time').trim(),
      limitedTime: offerData.limitedTime !== undefined ? Boolean(offerData.limitedTime) : true,
      active: true,
      isDemo: false,
      createdAt: now,
    };
    db.offers.unshift(created);
    db.auditLog.unshift({
      id: makeId('log'),
      timestamp: now,
      action: 'OFFER_SAVED',
      actor: 'Admin',
      summary: `Added new offer: "${created.title}"`,
    });
    writeDb(db);
    return created;
  }
}

export async function toggleOfferStatus(offerId, active) {
  const db = readDb();
  const idx = db.offers.findIndex((o) => o.id === offerId);
  if (idx === -1) throw new Error('Offer not found');
  db.offers[idx].active = Boolean(active);
  db.auditLog.unshift({
    id: makeId('log'),
    timestamp: new Date().toISOString(),
    action: active ? 'OFFER_SAVED' : 'OFFER_EXPIRED',
    actor: 'Admin',
    summary: `${active ? 'Reactivated' : 'Expired'} offer: "${db.offers[idx].title}"`,
  });
  writeDb(db);
  return db.offers[idx];
}

export async function getRules() {
  const db = readDb();
  return { ...db.rules };
}

export async function updateRules(newRules) {
  const db = readDb();
  const stampsNeeded = Math.max(2, Math.min(20, Number(newRules.stampsNeeded) || 5));
  const pointsPerStep = Math.max(1, Math.min(50, Number(newRules.pointsPerStep) || 1));
  const rupeesPerStep = Math.max(1, Math.min(500, Number(newRules.rupeesPerStep) || 10));
  const pointsNeeded = Math.max(10, Math.min(2000, Number(newRules.pointsNeeded) || 100));
  const maxRewardValue = Math.max(10, Math.min(1000, Number(newRules.maxRewardValue) || 60));

  db.rules = {
    stampsNeeded,
    pointsPerStep,
    rupeesPerStep,
    pointsNeeded,
    maxRewardValue,
  };

  db.auditLog.unshift({
    id: makeId('log'),
    timestamp: new Date().toISOString(),
    action: 'RULES_UPDATED',
    actor: 'Admin',
    summary: `Updated rules: ${stampsNeeded} stamps/free, ${pointsPerStep} pt per ₹${rupeesPerStep}, ${pointsNeeded} pts = free up to ₹${maxRewardValue}`,
  });
  writeDb(db);
  return { ...db.rules };
}

// --- Staff Visit & Reward Operations ---

export async function addVisit({ customerPhone, customerName, cartItems }) {
  const cleanPhone = normalizePhone(customerPhone);
  if (cleanPhone.length !== 10) {
    throw new Error('Select a valid customer (10-digit phone).');
  }
  if (!Array.isArray(cartItems) || cartItems.length === 0) {
    throw new Error('Select at least one menu item.');
  }

  const db = readDb();
  let customer = db.customers.find((c) => c.phone === cleanPhone);
  if (!customer) {
    customer = {
      id: `cust-${cleanPhone}`,
      name: String(customerName || `Guest ${cleanPhone.slice(-4)}`).trim(),
      phone: cleanPhone,
      points: 0,
      stamps: {},
      unlockedRewards: [],
      redeemedRewards: [],
      visitCount: 0,
      totalSpent: 0,
      isDemo: false,
      createdAt: new Date().toISOString(),
      lastVisitAt: null,
    };
    db.customers.push(customer);
  }

  const now = new Date().toISOString();
  const rules = db.rules;
  const lineItems = [];
  let totalAmount = 0;

  for (const entry of cartItems) {
    const qty = Number(entry.qty) || 0;
    if (qty <= 0) continue;
    const menuItem = db.menu.find((m) => m.id === entry.itemId);
    if (!menuItem) continue;
    lineItems.push({
      itemId: menuItem.id,
      name: menuItem.name,
      qty,
      price: menuItem.price,
      stampEligible: menuItem.stampEligible,
    });
    totalAmount += menuItem.price * qty;
  }

  if (lineItems.length === 0) {
    throw new Error('Select at least one valid menu item.');
  }

  const pointsEarned = Math.floor(totalAmount / rules.rupeesPerStep) * rules.pointsPerStep;
  customer.points = (customer.points || 0) + pointsEarned;
  customer.visitCount = (customer.visitCount || 0) + 1;
  customer.totalSpent = (customer.totalSpent || 0) + totalAmount;
  customer.lastVisitAt = now;

  const newlyUnlocked = [];
  const stampsEarned = [];

  // Process stamps per item
  for (const item of lineItems) {
    if (!item.stampEligible) continue;
    const prevStamps = customer.stamps[item.itemId] || 0;
    let totalStamps = prevStamps + item.qty;
    stampsEarned.push({ itemId: item.itemId, name: item.name, count: item.qty });

    while (totalStamps >= rules.stampsNeeded) {
      totalStamps -= rules.stampsNeeded;
      const stampReward = {
        id: makeId('rew-stamp'),
        type: 'stamp',
        itemId: item.itemId,
        itemName: item.name,
        title: `Free ${item.name}`,
        subtitle: `${rules.stampsNeeded}/${rules.stampsNeeded} Stamp Card Completed — 6th is FREE!`,
        unlockedAt: now,
        redeemed: false,
      };
      customer.unlockedRewards.push(stampReward);
      newlyUnlocked.push(stampReward);
    }
    customer.stamps[item.itemId] = totalStamps;
  }

  // Process points threshold rewards
  while (customer.points >= rules.pointsNeeded) {
    customer.points -= rules.pointsNeeded;
    const pointsReward = {
      id: makeId('rew-pts'),
      type: 'points',
      title: `Free Item up to ₹${rules.maxRewardValue}`,
      subtitle: `Unlocked via ${rules.pointsNeeded} Loyalty Points`,
      maxValue: rules.maxRewardValue,
      unlockedAt: now,
      redeemed: false,
    };
    customer.unlockedRewards.push(pointsReward);
    newlyUnlocked.push(pointsReward);
  }

  const visit = {
    id: makeId('vis'),
    customerPhone: customer.phone,
    customerName: customer.name,
    items: lineItems.map(({ itemId, name, qty, price }) => ({ itemId, name, qty, price })),
    totalAmount,
    pointsEarned,
    stampsEarned,
    createdAt: now,
    isDemo: false,
  };

  db.visits.unshift(visit);

  const itemsSummary = lineItems.map((i) => `${i.qty}x ${i.name}`).join(', ');
  db.auditLog.unshift({
    id: makeId('log'),
    timestamp: now,
    action: 'VISIT_ADDED',
    actor: 'Staff',
    customerPhone: customer.phone,
    customerName: customer.name,
    summary: `Visit confirmed (₹${totalAmount}): ${itemsSummary} → +${pointsEarned} pts`,
  });

  for (const rew of newlyUnlocked) {
    db.auditLog.unshift({
      id: makeId('log'),
      timestamp: now,
      action: 'REWARD_UNLOCKED',
      actor: 'System',
      customerPhone: customer.phone,
      customerName: customer.name,
      summary: `Reward unlocked for ${customer.name}: ${rew.title}`,
    });
  }

  writeDb(db);
  return {
    customer: { ...customer },
    visit,
    pointsEarned,
    newlyUnlocked,
  };
}

export async function redeemReward({ customerPhone, rewardId }) {
  const cleanPhone = normalizePhone(customerPhone);
  const db = readDb();
  const customer = db.customers.find((c) => c.phone === cleanPhone);
  if (!customer) throw new Error('Customer not found.');

  const idx = (customer.unlockedRewards || []).findIndex((r) => r.id === rewardId && !r.redeemed);
  if (idx === -1) throw new Error('Unlocked reward not found or already redeemed.');

  const now = new Date().toISOString();
  const [reward] = customer.unlockedRewards.splice(idx, 1);
  const redeemedEntry = {
    ...reward,
    redeemed: true,
    redeemedAt: now,
  };
  customer.redeemedRewards = customer.redeemedRewards || [];
  customer.redeemedRewards.unshift(redeemedEntry);

  db.auditLog.unshift({
    id: makeId('log'),
    timestamp: now,
    action: 'REWARD_REDEEMED',
    actor: 'Staff',
    customerPhone: customer.phone,
    customerName: customer.name,
    summary: `Staff redeemed "${reward.title}" for ${customer.name} (${customer.phone})`,
  });

  writeDb(db);
  return {
    customer: { ...customer },
    redeemedReward: redeemedEntry,
  };
}

// --- Admin Auth, Analytics, Exports, Audit, Reset ---

export async function verifyAdminPin(pin) {
  const db = readDb();
  return String(pin).trim() === String(db.adminPin || '1234');
}

export async function changeAdminPin(currentPin, newPin) {
  const db = readDb();
  if (String(currentPin).trim() !== String(db.adminPin)) {
    throw new Error('Current PIN is incorrect.');
  }
  const cleanNew = String(newPin).trim();
  if (!/^\d{4,6}$/.test(cleanNew)) {
    throw new Error('New PIN must be 4 to 6 digits.');
  }
  db.adminPin = cleanNew;
  db.auditLog.unshift({
    id: makeId('log'),
    timestamp: new Date().toISOString(),
    action: 'PIN_CHANGED',
    actor: 'Admin',
    summary: 'Staff/Admin PIN was updated.',
  });
  writeDb(db);
  return true;
}

export async function getDashboardStats() {
  const db = readDb();
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const sevenDaysAgo = startOfToday - 6 * 24 * 60 * 60 * 1000;

  const totalCustomers = db.customers.length;
  const visitsToday = db.visits.filter((v) => new Date(v.createdAt).getTime() >= startOfToday).length;
  const visitsThisWeek = db.visits.filter((v) => new Date(v.createdAt).getTime() >= sevenDaysAgo).length;

  const repeatCustomers = db.customers.filter((c) => (c.visitCount || 0) >= 2).length;
  const repeatPercent = totalCustomers > 0 ? Math.round((repeatCustomers / totalCustomers) * 100) : 0;

  const rewardsRedeemed = db.customers.reduce(
    (sum, c) => sum + (c.redeemedRewards ? c.redeemedRewards.length : 0),
    0
  );

  const itemCounts = {};
  for (const v of db.visits) {
    for (const item of v.items || []) {
      itemCounts[item.name] = (itemCounts[item.name] || 0) + (item.qty || 1);
    }
  }

  const topItems = Object.entries(itemCounts)
    .map(([name, count]) => ({
      name: name.replace(/^Millet\s+/i, ''),
      fullName: name,
      count,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  return {
    totalCustomers,
    visitsToday,
    visitsThisWeek,
    repeatPercent,
    rewardsRedeemed,
    totalVisits: db.visits.length,
    topItems,
  };
}

export async function getAuditLog() {
  const db = readDb();
  return [...db.auditLog];
}

function escapeCsvCell(val) {
  const s = String(val ?? '');
  if (s.includes(',') || s.includes('"') || s.includes('\n')) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export async function exportCustomersCsv() {
  const db = readDb();
  const headers = ['Name', 'Phone', 'Points', 'Visits', 'TotalSpent_INR', 'UnlockedRewards', 'RedeemedRewards', 'LastVisit'];
  const rows = db.customers.map((c) => [
    c.name,
    c.phone,
    c.points,
    c.visitCount,
    c.totalSpent,
    (c.unlockedRewards || []).length,
    (c.redeemedRewards || []).length,
    c.lastVisitAt || '',
  ]);
  return [headers, ...rows].map((r) => r.map(escapeCsvCell).join(',')).join('\n');
}

export async function exportVisitsCsv() {
  const db = readDb();
  const headers = ['VisitID', 'Timestamp', 'CustomerName', 'Phone', 'Items', 'BillTotal_INR', 'PointsEarned'];
  const rows = db.visits.map((v) => [
    v.id,
    v.createdAt,
    v.customerName,
    v.customerPhone,
    (v.items || []).map((i) => `${i.qty}x ${i.name}`).join('; '),
    v.totalAmount,
    v.pointsEarned,
  ]);
  return [headers, ...rows].map((r) => r.map(escapeCsvCell).join(',')).join('\n');
}

export async function resetDemoData() {
  const seed = buildSeedDb();
  writeDb(seed);
  localStorage.removeItem(CELEBRATED_REWARDS_KEY);
  localStorage.setItem(SESSION_CUSTOMER_KEY, '9999999999');
  return seed;
}

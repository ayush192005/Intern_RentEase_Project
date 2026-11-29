// Category-aware placeholder shown when a product has no image or its image URL fails to load
const ICONS = {
    bed: '🛏️',
    sofa: '🛋️',
    table: '🍽️',
    furniture: '🪑',
    fridge: '🧊',
    'washing machine': '🧺',
    tv: '📺',
    appliance: '🔌'
};

export const getPlaceholderImage = (product = {}) => {
    const cat = (product.category || '').toLowerCase().trim();
    const icon = ICONS[cat] || '📦';
    const label = (product.title || cat || 'RentEase').slice(0, 28).replace(/[<>&"']/g, '');
    const svg =
        `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">` +
        `<rect width="600" height="400" fill="#F2EDE4"/>` +
        `<text x="300" y="190" font-size="110" text-anchor="middle" dominant-baseline="middle">${icon}</text>` +
        `<text x="300" y="320" font-size="26" font-family="Arial, sans-serif" fill="#555" text-anchor="middle">${label}</text>` +
        `</svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

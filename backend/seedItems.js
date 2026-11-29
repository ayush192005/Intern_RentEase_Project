// backend/seedItems.js - single source of truth for the catalog (16 different items)
// Categories used here match the filters on the Home, Furniture and Appliances pages.
const U = (id) => `https://images.unsplash.com/${id}?w=600`;

module.exports = [
  // ==================== FURNITURE ====================
  { title: "King Size Royal Bed", category: "bed", description: "Premium teak wood bed frame with mattress.", price: 1499, securityDeposit: 3500, location: "Mumbai", image: U("photo-1505693416388-ac5ce068fe85") },
  { title: "Queen Size Storage Bed", category: "bed", description: "Engineered wood bed with hydraulic storage and orthopedic mattress.", price: 1099, securityDeposit: 2500, location: "Pune", image: U("photo-1522771739844-6a9f6d5f14af") },
  { title: "3-Seater Fabric Sofa", category: "sofa", description: "Grey fabric sofa with plush cushions.", price: 1199, securityDeposit: 2500, location: "Chicago", image: U("photo-1555041469-a586c61ea9bc") },
  { title: "L-Shape Corner Sofa", category: "sofa", description: "6-seater L-shape sofa set in premium leatherette, ideal for large living rooms.", price: 1899, securityDeposit: 4000, location: "Bengaluru", image: U("photo-1493663284031-b7e3aefcae8e") },
  { title: "Wooden Study Table & Chair", category: "table", description: "Solid oak study table with chair.", price: 499, securityDeposit: 800, location: "Hyderabad", image: U("photo-1530018607912-eff2daa1bac4") },
  { title: "4-Seater Dining Table Set", category: "table", description: "Sheesham wood dining table with 4 cushioned chairs.", price: 899, securityDeposit: 1800, location: "Jaipur", image: U("photo-1617806118233-18e1de247200") },
  { title: "3-Door Wooden Wardrobe", category: "furniture", description: "Spacious wardrobe with mirror, 2 drawers and hanging space.", price: 799, securityDeposit: 1600, location: "Kolkata", image: U("photo-1558997519-83ea9252edf8") },
  { title: "Ergonomic Office Chair", category: "furniture", description: "Mesh back chair with lumbar support and adjustable height.", price: 399, securityDeposit: 700, location: "Noida", image: U("photo-1580480055273-228ff5388ef8") },

  // ==================== APPLIANCES ====================
  { title: "Double Door Frost-Free Refrigerator", category: "fridge", description: "260L 3-Star smart fridge.", price: 1299, securityDeposit: 3000, location: "New Delhi", image: U("photo-1584622650111-993a426fbf0a") },
  { title: "Single Door Mini Fridge 190L", category: "fridge", description: "Compact 190L fridge, perfect for bachelors and small flats.", price: 699, securityDeposit: 1500, location: "Chandigarh", image: U("photo-1571175443880-49e1d25b2bc5") },
  { title: "Front Load Washing Machine 7kg", category: "washing machine", description: "Fully automatic with steam wash.", price: 1099, securityDeposit: 2200, location: "Chennai", image: U("photo-1626806787461-102c1bfaaea1") },
  { title: "Top Load Washing Machine 6.5kg", category: "washing machine", description: "Semi-smart top load washer with 10 wash programs.", price: 799, securityDeposit: 1700, location: "Ahmedabad", image: U("photo-1610557892470-55d9e80c0bce") },
  { title: '43" 4K Smart Android TV', category: "tv", description: '43" 4K LED TV with Netflix.', price: 1199, securityDeposit: 2200, location: "Gurugram", image: U("photo-1593784991095-a205069470b6") },
  { title: '55" 4K QLED Smart TV', category: "tv", description: "Big-screen QLED TV with Dolby Audio and built-in streaming apps.", price: 1799, securityDeposit: 3500, location: "Lucknow", image: U("photo-1593359677879-a4bb92f829d1") },
  { title: "1.5 Ton 3-Star Split AC", category: "appliance", description: "Inverter split AC with fast cooling. Free installation included.", price: 1599, securityDeposit: 3500, location: "Ambala", image: U("photo-1585338107529-13afc5f02586") },
  { title: "28L Convection Microwave Oven", category: "appliance", description: "Grill, bake and reheat with auto-cook menus.", price: 549, securityDeposit: 1200, location: "Indore", image: U("photo-1585659722983-3a675dabf23d") }
];

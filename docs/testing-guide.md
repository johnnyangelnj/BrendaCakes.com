# 🧪 Testing Guide - E-Commerce Features

**Quick guide to test your new landing page features**

## Prerequisites

### Start Backend
```bash
cd backend
docker-compose up -d
```

Verify backend is running: http://localhost:8000/docs

### Start Frontend
```bash
cd frontend
npm install  # First time only
npm run dev
```

Verify frontend is running: http://localhost:3000

---

## 🔐 Test Authentication

### 1. Create a New Account
1. Navigate to http://localhost:3000/signup
2. Fill in the form:
   - First Name: `Test`
   - Last Name: `User`
   - Email: `test@example.com`
   - Password: `password123` (8+ characters)
   - Confirm Password: `password123`
   - Check "I agree to Terms"
3. Click **Sign Up**
4. ✅ Check: Should redirect to account page with token stored

### 2. Login
1. Navigate to http://localhost:3000/login
2. Enter credentials:
   - Email: `test@example.com`
   - Password: `password123`
3. Click **Sign In**
4. ✅ Check: Should redirect to home/account with auth token

### 3. Test Social Login (Visual Only)
1. On login/signup pages
2. ✅ Check: Google and Facebook buttons are visible
3. Note: Social OAuth requires API keys (not configured yet)

---

## 🛒 Test Shopping Cart

### 1. Browse Menu
1. Navigate to http://localhost:3000/menu
2. ✅ Check: Menu items load from backend
3. ✅ Check: Category filter tabs appear
4. ✅ Check: Each item has "Add to Cart" button

### 2. Add Items to Cart
1. Click **Add to Cart** on any menu item
2. ✅ Check: Button turns green with checkmark
3. ✅ Check: Text changes to "Added to Cart!"
4. ✅ Check: Cart icon in header shows badge with count
5. Add 2-3 different items

### 3. Add Multiple Quantities
1. Click "Add to Cart" on same item twice
2. ✅ Check: Quantity increments (not duplicate item)

### 4. View Cart
1. Click cart icon in header OR
2. Navigate to http://localhost:3000/cart
3. ✅ Check: All added items appear
4. ✅ Check: Quantities are correct
5. ✅ Check: Prices match menu

### 5. Adjust Quantities
1. Click **+** button on an item
2. ✅ Check: Quantity increases, total updates
3. Click **-** button
4. ✅ Check: Quantity decreases, total updates
5. ✅ Check: Item removes if quantity hits 0

### 6. Remove Items
1. Click **Remove** on an item
2. ✅ Check: Item disappears from cart
3. ✅ Check: Totals recalculate
4. ✅ Check: Cart count badge updates

### 7. Test Calculations
1. With cart total under $50:
   - ✅ Check: Shipping shows $8.99
2. Add more items to exceed $50:
   - ✅ Check: Shipping shows "FREE"
3. ✅ Check: Tax calculates at 8% of subtotal
4. ✅ Check: Total = Subtotal + Tax + Shipping

### 8. Clear Cart
1. Click **Clear Cart** button
2. ✅ Check: Confirmation prompt appears
3. Confirm
4. ✅ Check: All items removed
5. ✅ Check: Empty cart message appears
6. ✅ Check: Cart badge shows 0

---

## 💳 Test Checkout Flow

### 1. Prepare Cart
1. Add 2-3 items to cart
2. Navigate to http://localhost:3000/checkout

### 2. Fill Contact Information
1. Enter email: `customer@example.com`
2. Enter phone: `(555) 123-4567`
3. ✅ Check: Form accepts input

### 3. Choose Delivery Method

**Test Standard Delivery:**
1. Select "Standard Delivery (3-5 days)"
2. ✅ Check: Shipping shows FREE or $8.99 (based on subtotal)
3. ✅ Check: Address form appears

**Test Express Delivery:**
1. Select "Express Delivery (1-2 days)"
2. ✅ Check: Shipping updates to $15.99
3. ✅ Check: Address form appears

**Test Store Pickup:**
1. Select "Store Pickup"
2. ✅ Check: Shipping shows FREE
3. ✅ Check: Address form DISAPPEARS

### 4. Fill Shipping Address (if delivery)
1. Switch back to Standard or Express
2. Fill in address:
   - First Name: `John`
   - Last Name: `Doe`
   - Address: `123 Main St`
   - City: `San Francisco`
   - State: `CA`
   - ZIP: `94102`
3. ✅ Check: All fields accept input

### 5. Add Special Instructions
1. Type in "Please leave at door"
2. ✅ Check: Textarea accepts text

### 6. Review Order Summary
1. Scroll to right sidebar
2. ✅ Check: All cart items listed
3. ✅ Check: Subtotal matches cart
4. ✅ Check: Shipping matches selected method
5. ✅ Check: Tax calculates correctly
6. ✅ Check: Total is accurate

### 7. Payment Section
1. Review payment section
2. ✅ Check: Stripe placeholder visible
3. ✅ Check: Security badges shown
4. Note: Actual payment requires Stripe API keys

### 8. Submit Order (Backend Required)
1. Click **Complete Order**
2. ⚠️ Expected: Will fail without backend order endpoint
3. TODO: Implement `/api/orders` endpoint

---

## 🎨 Test Responsive Design

### Desktop (> 1024px)
1. Maximize browser window
2. ✅ Check: 3-column menu grid
3. ✅ Check: Full navigation visible
4. ✅ Check: Sidebar visible in checkout

### Tablet (768px - 1024px)
1. Resize browser to ~800px wide
2. ✅ Check: 2-column menu grid
3. ✅ Check: Navigation still visible
4. ✅ Check: Responsive layout

### Mobile (< 768px)
1. Resize browser to ~375px wide (iPhone size)
2. ✅ Check: Hamburger menu appears
3. ✅ Check: Single column menu
4. ✅ Check: Cart icon visible
5. ✅ Check: Forms stack vertically
6. Click hamburger menu:
   - ✅ Check: Menu slides in from right
   - ✅ Check: Close button (X) works
   - ✅ Check: Links navigate correctly

---

## 🧹 Test LocalStorage Persistence

### 1. Cart Persistence
1. Add items to cart
2. Refresh the page (F5 or Cmd+R)
3. ✅ Check: Cart items still present
4. Navigate to different pages
5. Return to cart
6. ✅ Check: Cart items persist

### 2. Clear Browser Data
1. Open DevTools (F12)
2. Go to **Application** tab
3. Expand **Local Storage**
4. Click your localhost URL
5. Find `cart` key
6. ✅ Check: Contains array of cart items
7. Right-click → Delete
8. Refresh page
9. ✅ Check: Cart is empty

### 3. Auth Token
1. Login to account
2. Open DevTools → Application → Local Storage
3. Find `authToken` key
4. ✅ Check: JWT token stored
5. Clear token → refresh
6. ✅ Check: User logged out

---

## 🔍 Test Navigation

### Header Links
1. Click each link in header:
   - **Menu** → `/menu`
   - **Gallery** → `/gallery`
   - **Promotions** → `/promotions`
   - **About** → `/about`
2. ✅ Check: Active page highlighted (different color)

### Footer Links
1. Scroll to footer
2. Click links in each column:
   - Shop column (Menu, Gallery, etc.)
   - Company column (About, Contact)
   - Social icons
3. ✅ Check: Navigate correctly

### Cart & Auth
1. Click cart icon → redirects to `/cart`
2. Click Login → redirects to `/login`
3. Click Sign Up → redirects to `/signup`

---

## 🐛 Common Issues & Solutions

### Backend Not Running
**Symptom:** Menu items don't load, "Failed to load menu items"  
**Fix:** 
```bash
cd backend
docker-compose up -d
```

### Frontend Not Running
**Symptom:** Page doesn't load  
**Fix:** 
```bash
cd frontend
npm run dev
```

### Port Already in Use
**Symptom:** "Port 3000 already in use" or "Port 8000 already in use"  
**Fix:**
```bash
# Kill process on port 3000 (macOS/Linux)
lsof -ti:3000 | xargs kill -9

# Kill process on port 8000
lsof -ti:8000 | xargs kill -9
```

### Database Not Initialized
**Symptom:** "Relation 'users' does not exist"  
**Fix:**
```bash
cd backend
docker-compose exec api python init_db.py
```

### Node Modules Missing
**Symptom:** "Cannot find module" errors  
**Fix:**
```bash
cd frontend
npm install
```

### Cart Not Updating
**Symptom:** Cart count badge doesn't update  
**Fix:** Refresh the page (browser cache issue)

---

## ✅ Integration Testing Checklist

Run through this complete flow:

- [ ] Start backend and frontend
- [ ] Create new user account
- [ ] Login with credentials
- [ ] Browse menu page
- [ ] Add 3 items to cart (different items)
- [ ] View cart page
- [ ] Adjust quantities (+/- buttons)
- [ ] Remove one item
- [ ] Verify calculations (subtotal, tax, shipping)
- [ ] Proceed to checkout
- [ ] Fill contact information
- [ ] Choose delivery method (test all 3)
- [ ] Fill shipping address
- [ ] Add special instructions
- [ ] Review order summary
- [ ] Test on mobile (resize browser to 375px)
- [ ] Test hamburger menu
- [ ] Clear cart
- [ ] Logout
- [ ] Login again
- [ ] Verify cart persists (or is empty if cleared)

---

## 📊 Next Testing Phase

Once backend is fully integrated:

1. **Order Creation:**
   - Test POST /api/orders
   - Verify order stored in database
   - Check order confirmation page

2. **Stripe Payment:**
   - Add Stripe API keys
   - Test checkout session creation
   - Complete test payment
   - Verify webhook handling

3. **User Profile:**
   - Test GET /auth/me
   - View order history
   - Update profile information

4. **Admin Features:**
   - Create admin user
   - Test product management
   - View all orders

---

## 🎉 Success Criteria

Your e-commerce landing page is working if:

✅ Users can create accounts and login  
✅ Menu loads from database  
✅ Shopping cart adds/removes items  
✅ Cart persists on page refresh  
✅ Calculations are accurate (subtotal, tax, shipping)  
✅ Checkout form collects all required data  
✅ Responsive design works on mobile/tablet/desktop  
✅ Navigation works across all pages  
✅ Brand styling is consistent  

---

**Happy Testing!** 🚀✨🦄

For issues, check the backend logs:
```bash
docker-compose logs -f api
```

Or frontend logs in the terminal running `npm run dev`.

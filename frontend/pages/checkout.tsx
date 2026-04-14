import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export default function Checkout() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    // Contact Info
    email: '',
    phone: '',
    
    // Shipping Address
    firstName: '',
    lastName: '',
    address: '',
    apartment: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'USA',
    
    // Payment Info (Placeholder - will be handled by Stripe)
    saveInfo: false,
    
    // Delivery Options
    deliveryMethod: 'standard', // standard, express, pickup
    deliveryDate: '',
    specialInstructions: ''
  });

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    } else {
      router.push('/cart');
    }
  }, [router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, type, value } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const shippingCost = formData.deliveryMethod === 'express' ? 15.99 : 
                       formData.deliveryMethod === 'pickup' ? 0 : 
                       subtotal > 50 ? 0 : 8.99;
  const total = subtotal + tax + shippingCost;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // TODO: Integrate with Stripe Payment Intent API
      // For now, simulate payment processing
      
      // Step 1: Create order in backend
      const orderResponse = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cartItems,
          customer: {
            email: formData.email,
            phone: formData.phone,
            firstName: formData.firstName,
            lastName: formData.lastName
          },
          shipping: {
            address: formData.address,
            apartment: formData.apartment,
            city: formData.city,
            state: formData.state,
            zipCode: formData.zipCode,
            country: formData.country
          },
          delivery: {
            method: formData.deliveryMethod,
            date: formData.deliveryDate,
            instructions: formData.specialInstructions
          },
          totals: {
            subtotal,
            tax,
            shipping: shippingCost,
            total
          }
        })
      });

      if (orderResponse.ok) {
        const order = await orderResponse.json();
        
        // Step 2: Initialize Stripe Checkout
        // TODO: Replace with actual Stripe integration
        /*
        const stripe = await loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);
        const { error } = await stripe.redirectToCheckout({
          sessionId: order.stripeSessionId
        });
        
        if (error) {
          console.error('Stripe error:', error);
          alert('Payment failed. Please try again.');
        }
        */
        
        // For now, simulate success
        localStorage.removeItem('cart');
        router.push(`/order-confirmation?orderId=${order.id}`);
      } else {
        alert('Order creation failed. Please try again.');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Checkout - BrendaCakes</title>
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <img 
                src="/assets/logos/brendacakes_proper_chef_unicorn_logo.svg" 
                alt="BrendaCakes" 
                className="h-16 w-auto"
              />
            </Link>
            <h1 className="font-playfair text-4xl font-bold bg-gradient-to-r from-candy-pink to-lavender bg-clip-text text-transparent">
              Checkout
            </h1>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Left: Checkout Form */}
              <div className="space-y-6">
                {/* Contact Information */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="font-playfair text-2xl font-bold mb-6">Contact Information</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-candy-pink focus:border-transparent transition"
                        placeholder="you@example.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-candy-pink focus:border-transparent transition"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>
                </div>

                {/* Delivery Method */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="font-playfair text-2xl font-bold mb-6">Delivery Method</h2>
                  
                  <div className="space-y-3">
                    <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-pink-50 transition">
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value="standard"
                        checked={formData.deliveryMethod === 'standard'}
                        onChange={handleChange}
                        className="mr-3"
                      />
                      <div className="flex-1">
                        <p className="font-bold">Standard Delivery (3-5 days)</p>
                        <p className="text-sm text-gray-600">{subtotal > 50 ? 'FREE' : '$8.99'}</p>
                      </div>
                    </label>

                    <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-pink-50 transition">
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value="express"
                        checked={formData.deliveryMethod === 'express'}
                        onChange={handleChange}
                        className="mr-3"
                      />
                      <div className="flex-1">
                        <p className="font-bold">Express Delivery (1-2 days)</p>
                        <p className="text-sm text-gray-600">$15.99</p>
                      </div>
                    </label>

                    <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-pink-50 transition">
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value="pickup"
                        checked={formData.deliveryMethod === 'pickup'}
                        onChange={handleChange}
                        className="mr-3"
                      />
                      <div className="flex-1">
                        <p className="font-bold">Store Pickup</p>
                        <p className="text-sm text-gray-600">FREE - Pick up at our bakery</p>
                      </div>
                    </label>
                  </div>

                  <div className="mt-4">
                    <label htmlFor="deliveryDate" className="block text-sm font-medium text-gray-700 mb-2">
                      Preferred Delivery/Pickup Date *
                    </label>
                    <input
                      type="date"
                      id="deliveryDate"
                      name="deliveryDate"
                      required
                      value={formData.deliveryDate}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-candy-pink focus:border-transparent transition"
                    />
                  </div>
                </div>

                {/* Shipping Address */}
                {formData.deliveryMethod !== 'pickup' && (
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h2 className="font-playfair text-2xl font-bold mb-6">Shipping Address</h2>
                    
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                            First Name *
                          </label>
                          <input
                            type="text"
                            id="firstName"
                            name="firstName"
                            required
                            value={formData.firstName}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-candy-pink focus:border-transparent transition"
                          />
                        </div>

                        <div>
                          <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                            Last Name *
                          </label>
                          <input
                            type="text"
                            id="lastName"
                            name="lastName"
                            required
                            value={formData.lastName}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-candy-pink focus:border-transparent transition"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                          Street Address *
                        </label>
                        <input
                          type="text"
                          id="address"
                          name="address"
                          required
                          value={formData.address}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-candy-pink focus:border-transparent transition"
                        />
                      </div>

                      <div>
                        <label htmlFor="apartment" className="block text-sm font-medium text-gray-700 mb-2">
                          Apartment, suite, etc. (optional)
                        </label>
                        <input
                          type="text"
                          id="apartment"
                          name="apartment"
                          value={formData.apartment}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-candy-pink focus:border-transparent transition"
                        />
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                            City *
                          </label>
                          <input
                            type="text"
                            id="city"
                            name="city"
                            required
                            value={formData.city}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-candy-pink focus:border-transparent transition"
                          />
                        </div>

                        <div>
                          <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-2">
                            State *
                          </label>
                          <input
                            type="text"
                            id="state"
                            name="state"
                            required
                            value={formData.state}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-candy-pink focus:border-transparent transition"
                          />
                        </div>

                        <div>
                          <label htmlFor="zipCode" className="block text-sm font-medium text-gray-700 mb-2">
                            ZIP Code *
                          </label>
                          <input
                            type="text"
                            id="zipCode"
                            name="zipCode"
                            required
                            value={formData.zipCode}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-candy-pink focus:border-transparent transition"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Special Instructions */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="font-playfair text-2xl font-bold mb-6">Special Instructions</h2>
                  <textarea
                    id="specialInstructions"
                    name="specialInstructions"
                    value={formData.specialInstructions}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-candy-pink focus:border-transparent transition"
                    placeholder="Any special requests or delivery instructions?"
                  />
                </div>

                {/* Payment Section */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h2 className="font-playfair text-2xl font-bold mb-6">Payment</h2>
                  <div className="bg-pink-50 border border-pink-200 rounded-lg p-4 mb-4">
                    <p className="text-sm text-gray-700">
                      <strong>Secure Payment:</strong> You'll be redirected to our secure payment provider (Stripe) to complete your purchase.
                    </p>
                  </div>
                  <div className="flex items-center space-x-4 text-gray-600">
                    <svg className="w-10 h-10" viewBox="0 0 60 25" fill="none"><path d="M2 2h56v21H2z" fill="#635BFF"/><path d="M17.5 17a.5.5 0 01-.5-.5v-8a.5.5 0 01.5-.5h4a.5.5 0 01.5.5v8a.5.5 0 01-.5.5h-4zM25.5 17a.5.5 0 01-.5-.5v-8a.5.5 0 01.5-.5h4a.5.5 0 01.5.5v8a.5.5 0 01-.5.5h-4zM33.5 17a.5.5 0 01-.5-.5v-8a.5.5 0 01.5-.5h4a.5.5 0 01.5.5v8a.5.5 0 01-.5.5h-4zM41.5 17a.5.5 0 01-.5-.5v-8a.5.5 0 01.5-.5h4a.5.5 0 01.5.5v8a.5.5 0 01-.5.5h-4z" fill="#fff"/></svg>
                    <span className="text-sm font-medium">Powered by Stripe</span>
                  </div>
                </div>
              </div>

              {/* Right: Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
                  <h2 className="font-playfair text-2xl font-bold mb-6">Order Summary</h2>

                  {/* Cart Items */}
                  <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex justify-between items-center">
                        <div className="flex-1">
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                        </div>
                        <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    ))}
                  </div>

                  {/* Totals */}
                  <div className="space-y-3 mb-6 border-t pt-4">
                    <div className="flex justify-between text-gray-700">
                      <span>Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-700">
                      <span>Shipping</span>
                      <span>{shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}</span>
                    </div>
                    <div className="flex justify-between text-gray-700">
                      <span>Tax (8%)</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="border-t pt-4 mb-6">
                    <div className="flex justify-between font-bold text-2xl">
                      <span>Total</span>
                      <span className="text-candy-pink">${total.toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-candy-pink to-lavender text-white font-bold py-4 px-6 rounded-lg hover:opacity-90 transition shadow-lg disabled:opacity-50 mb-4"
                  >
                    {loading ? 'Processing...' : 'Complete Order'}
                  </button>

                  <Link href="/cart">
                    <button type="button" className="w-full border-2 border-gray-300 text-gray-700 font-bold py-3 px-6 rounded-lg hover:bg-gray-50 transition">
                      ← Back to Cart
                    </button>
                  </Link>

                  {/* Security Badges */}
                  <div className="mt-6 pt-6 border-t text-center">
                    <div className="flex items-center justify-center space-x-2 text-gray-600 text-sm mb-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      <span>SSL Encrypted & Secure</span>
                    </div>
                    <p className="text-xs text-gray-500">Your payment information is safe with us</p>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

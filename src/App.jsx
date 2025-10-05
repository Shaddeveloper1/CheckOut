import { useState } from 'react';
import './App.css';
import { VisaLogo, MasterCardLogo, AmexLogo, MetroLogo } from './assets/CardLogos';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe('pk_test_51N...YOUR_PUBLIC_KEY_HERE'); // Replace with your Stripe public key

const CARD_TYPES = [
  { name: 'Visa', logo: <VisaLogo /> },
  { name: 'MasterCard', logo: <MasterCardLogo /> },
  { name: 'American Express', logo: <AmexLogo /> },
  { name: 'Metro', logo: <MetroLogo /> },
];

const DUMMY_CART = [
  {
    id: 1,
    name: 'Modern Sofa',
    price: 499.99,
    image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=400&q=80',
    qty: 2,
  },
  {
    id: 2,
    name: 'Classic Sofa',
    price: 349.99,
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
    qty: 1,
  },
];

function CheckoutForm({ darkMode, cartTotal }) {
  const [cardType, setCardType] = useState('Visa');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    cardholderName: '',
    billingZip: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    country: '',
  });

  // Simple authentication: require all fields
  const validateForm = () => {
    if (!form.cardholderName.trim()) return 'Name on card is required.';
    if (!form.addressLine1.trim()) return 'Address Line 1 is required.';
    if (!form.city.trim()) return 'City is required.';
    if (!form.state.trim()) return 'State/Province is required.';
    if (!form.country.trim()) return 'Country is required.';
    if (!form.billingZip.trim()) return 'ZIP/Postal code is required.';
    return null;
  };
  const stripe = useStripe();
  const elements = useElements();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);
    // Validate required fields
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      setLoading(false);
      return;
    }
    if (!stripe || !elements) {
      setError('Stripe not loaded');
      setLoading(false);
      return;
    }
    // Here you would call your backend to create a PaymentIntent and confirm the payment
    // This is a placeholder for demo purposes
    setTimeout(() => {
      setSuccess(true);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className={`checkout-container${darkMode ? ' dark' : ''}`}>
      <h1 className="checkout-title">Checkout</h1>
      <form className="checkout-form" onSubmit={handleSubmit}>
        <div className="card-type-group">
          {CARD_TYPES.map((type) => (
            <label
              key={type.name}
              className={`card-type-option${cardType === type.name ? ' selected' : ''}`}
              tabIndex={0}
              aria-checked={cardType === type.name}
              onClick={() => setCardType(type.name)}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setCardType(type.name)}
            >
              {type.logo}
              <span>{type.name}</span>
            </label>
          ))}
        </div>

        {/* Card Number, Expiry, CVC, Name, ZIP/Postal Code */}
        <div className="input-group">
          <label htmlFor="card-element">Card Details</label>
          <CardElement
            id="card-element"
            options={{
              style: { base: { fontSize: '16px' } },
              hidePostalCode: false,
            }}
          />
        </div>
        <div className="input-group">
          <label htmlFor="cardholder-name">Name on Card</label>
          <input
            id="cardholder-name"
            name="cardholder-name"
            type="text"
            placeholder="Full Name"
            required
            autoComplete="cc-name"
            value={form.cardholderName}
            onChange={e => setForm(f => ({ ...f, cardholderName: e.target.value }))}
          />
        </div>
        <div className="input-group">
          <label htmlFor="address-line1">Address Line 1</label>
          <input
            id="address-line1"
            name="address-line1"
            type="text"
            placeholder="Street address"
            required
            autoComplete="address-line1"
            value={form.addressLine1}
            onChange={e => setForm(f => ({ ...f, addressLine1: e.target.value }))}
          />
        </div>
        <div className="input-group">
          <label htmlFor="address-line2">Address Line 2 (optional)</label>
          <input
            id="address-line2"
            name="address-line2"
            type="text"
            placeholder="Apartment, suite, etc."
            autoComplete="address-line2"
            value={form.addressLine2}
            onChange={e => setForm(f => ({ ...f, addressLine2: e.target.value }))}
          />
        </div>
        <div className="input-row">
          <div className="input-group">
            <label htmlFor="city">City</label>
            <input
              id="city"
              name="city"
              type="text"
              placeholder="City"
              required
              autoComplete="address-level2"
              value={form.city}
              onChange={e => setForm(f => ({ ...f, city: e.target.value }))}
            />
          </div>
          <div className="input-group">
            <label htmlFor="state">State/Province</label>
            <input
              id="state"
              name="state"
              type="text"
              placeholder="State/Province"
              required
              autoComplete="address-level1"
              value={form.state}
              onChange={e => setForm(f => ({ ...f, state: e.target.value }))}
            />
          </div>
        </div>
        <div className="input-row">
          <div className="input-group">
            <label htmlFor="country">Country</label>
            <input
              id="country"
              name="country"
              type="text"
              placeholder="Country"
              required
              autoComplete="country"
              value={form.country}
              onChange={e => setForm(f => ({ ...f, country: e.target.value }))}
            />
          </div>
          <div className="input-group">
            <label htmlFor="billing-zip">ZIP/Postal Code</label>
            <input
              id="billing-zip"
              name="billing-zip"
              type="text"
              placeholder="ZIP/Postal"
              required
              autoComplete="postal-code"
              maxLength={12}
              value={form.billingZip}
              onChange={e => setForm(f => ({ ...f, billingZip: e.target.value }))}
            />
          </div>
        </div>
        <div className="checkout-total-summary" style={{
          fontWeight: 600,
          fontSize: '1.1rem',
          margin: '1.2rem 0 0.5rem 0',
          textAlign: 'right',
        }}>
          Total: ${cartTotal.toFixed(2)}
        </div>
        <button className="pay-btn" type="submit" disabled={loading || !stripe}>
          {loading ? 'Processing...' : 'Pay Now'}
        </button>
        {error && <div style={{ color: 'red', marginTop: '1rem' }}>{error}</div>}
        {success && <div style={{ color: 'green', marginTop: '1rem' }}>Payment successful! (Demo only)</div>}
      </form>
    </div>
  );
}

function Cart({ cart, onQtyChange, darkMode }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  return (
    <div className={`cart-container${darkMode ? ' dark' : ''}`}>
      <div className="cart-title">Your Cart</div>
      <div className="cart-items">
        {cart.map(item => (
          <div className="cart-item" key={item.id}>
            <img className="cart-item-img" src={item.image} alt={item.name} />
            <div className="cart-item-info">
              <div className="cart-item-title">{item.name}</div>
              <div className="cart-item-qty">
                <button className="cart-item-qty-btn" type="button" onClick={() => onQtyChange(item.id, item.qty - 1)} disabled={item.qty <= 1}>-</button>
                <span>{item.qty}</span>
                <button className="cart-item-qty-btn" type="button" onClick={() => onQtyChange(item.id, item.qty + 1)}>+</button>
                <span className="cart-item-price">${(item.price * item.qty).toFixed(2)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-total">Total: ${total.toFixed(2)}</div>
    </div>
  );
}

function App() {
  const [cart, setCart] = useState(DUMMY_CART);
  const [darkMode, setDarkMode] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches);

  const handleQtyChange = (id, qty) => {
    setCart(cart => cart.map(item => item.id === id ? { ...item, qty: Math.max(1, qty) } : item));
  };

  // Toggle day/night mode
  const toggleMode = () => {
    setDarkMode((prev) => !prev);
    document.documentElement.setAttribute('data-theme', darkMode ? 'light' : 'dark');
  };

  return (
    <div>
      <div className="mode-toggle" style={{ maxWidth: 900, margin: '0 auto', marginTop: '1.5rem' }}>
        <button onClick={toggleMode} aria-label="Toggle day/night mode">
          {darkMode ? '🌙 Night' : '☀️ Day'}
        </button>
      </div>
      <div className="checkout-main">
        <Cart cart={cart} onQtyChange={handleQtyChange} darkMode={darkMode} />
        <Elements stripe={stripePromise}>
          <CheckoutForm darkMode={darkMode} cartTotal={cart.reduce((sum, item) => sum + item.price * item.qty, 0)} />
        </Elements>
      </div>
    </div>
  );
}

export default App;

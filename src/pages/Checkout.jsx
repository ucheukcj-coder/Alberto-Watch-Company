
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import SectionIntro from "../components/SectionIntro.jsx";
import { useCart } from "../context/CartContext.jsx";
import formatPrice from "../utils/formatPrice.js";
import readApiJson from "../utils/readApiJson.js";
import apiFetch from "../utils/apiFetch.js";

export default function Checkout() {
  const {
    selectedItems,
    selectedSubtotal,
    selectedCount,
    clearCart
  } = useCart();
 
  const [searchParams] = useSearchParams();
  const fromCart = searchParams.get('from') === 'cart';
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [orderId, setOrderId] = useState("");
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setCustomer((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (selectedItems.length === 0 || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await apiFetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer,
          items: selectedItems.map(({ id, quantity }) => ({ id, quantity })),
        }),
      });
      const result = await readApiJson(response, "Order service is unavailable. The backend may not be deployed yet.");

      if (!response.ok) {
        throw new Error(result.error || "We could not submit your order.");
      }

      setOrderId(result.order.id);
      clearCart();
      setOrderPlaced(true);
    } catch (error) {
      setSubmitError(error.message || "The order service is unavailable. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (orderPlaced) {
    return (
      <section className="page-section checkout-section">
        <div className="content-width">
          <div className="checkout-success">
            <p className="eyebrow">Alberto Watch Company</p>
            <h1>Thank you, {customer.name}.</h1>
            <p>
              Your demo order has been recorded as {orderId}. No payment was taken.
            </p>
            <Link className="button button-gold" to="/">
              Return Home
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const hasSelection = selectedCount > 0;

  return (
    <section className="page-section checkout-section">
      <div className="content-width">
        <SectionIntro
          eyebrow="Almost yours"
          title="Complete your selection."
        />

        {!hasSelection ? (
          <div className="cart-empty">
            <p>{fromCart ? 'No items selected for checkout.' : 'Your shopping bag is empty. Add a watch before checking out.'}</p>
            <Link className="button button-gold" to="/cart">
              {fromCart ? 'Go back and select items' : 'Explore Collections'}
            </Link>
          </div>
        ) : (
          <div className="checkout-layout">
            <form className="checkout-form" onSubmit={handleSubmit}>
              <h2>Customer information</h2>

              <label htmlFor="checkout-name">Full name</label>
              <input
                id="checkout-name"
                name="name"
                value={customer.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                autoComplete="name"
                required
              />

              <label htmlFor="checkout-email">Email address</label>
              <input
                id="checkout-email"
                name="email"
                type="email"
                value={customer.email}
                onChange={handleChange}
                placeholder="Enter your email"
                autoComplete="email"
                required
              />

              <label htmlFor="checkout-phone">Phone number</label>
              <input
                id="checkout-phone"
                name="phone"
                type="tel"
                value={customer.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                autoComplete="tel"
                required
              />

              <label htmlFor="checkout-address">Delivery address</label>
              <textarea
                id="checkout-address"
                name="address"
                value={customer.address}
                onChange={handleChange}
                placeholder="Enter your delivery address"
                autoComplete="street-address"
                rows="3"
                required
              />

              <p className="checkout-notice">
                Demonstration order only. No payment will be processed.
              </p>

              {submitError && <p role="alert">{submitError}</p>}

              <button className="button button-gold" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Complete Demo Order"}
              </button>
            </form>

            <aside className="checkout-summary">
              <h2>Your order</h2>

              {selectedItems.map((item) => (
                <div className="checkout-summary-item" key={item.id}>
                  <img src={item.image} alt={item.alt} />

                  <div>
                    <p className="product-brand">{item.brand}</p>
                    <h3>{item.model}</h3>
                    <p>Quantity: {item.quantity}</p>
                    <strong>
                      {formatPrice(item.price * item.quantity)}
                    </strong>
                  </div>
                </div>
              ))}

              <div className="cart-summary-line checkout-total">
                <span>Subtotal ({selectedCount} item{selectedCount === 1 ? '' : 's'})</span>
                <strong>{formatPrice(selectedSubtotal)}</strong>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}

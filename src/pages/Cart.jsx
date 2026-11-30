
import { Link, useNavigate } from "react-router-dom";
import SectionIntro from "../components/SectionIntro.jsx";
import { useCart } from "../context/CartContext.jsx";
import formatPrice from "../utils/formatPrice.js";

export default function Cart() {
  const {
    cart,
    cartCount,
    subtotal,
    selectedIds,
    selectedCount,
    selectedSubtotal,
    allSelected,
    removeFromCart,
    updateQuantity,
    toggleSelect,
    selectAll,
    deselectAll,
  } = useCart();
  const navigate = useNavigate();

  const hasSelection = selectedCount > 0;

  function handleCheckout(event) {
    if (!hasSelection) {
      event.preventDefault();
      return;
    }
    navigate('/checkout?from=cart');
  }

  return (
    <section className="page-section cart-section">
      <div className="content-width">
        <SectionIntro
          eyebrow="Your selection"
          title="Your shopping bag."
        />

        {cart.length === 0 ? (
          <div className="cart-empty">
            <p>Your shopping bag is currently empty.</p>
            <Link className="button button-gold" to="/collections">
              Explore Collections
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-header">
              <label className="cart-select-all">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={allSelected ? deselectAll : selectAll}
                />
                <span>Select all</span>
              </label>
              <p className="cart-item-count">
                {selectedCount} of {cartCount} item{cartCount === 1 ? "" : "s"} selected
              </p>
            </div>

            <div className="cart-layout">
              <div className="cart-items">
                {cart.map((item) => {
                  const isSelected = selectedIds.includes(item.id);
                  return (
                    <article className={`cart-item${isSelected ? ' selected' : ''}`} key={item.id}>
                      <label className="cart-item-checkbox">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleSelect(item.id)}
                        />
                        <span className="checkmark"></span>
                      </label>

                      <img src={item.image} alt={item.alt} />

                      <div className="cart-item-details">
                        <p className="product-brand">{item.brand}</p>
                        <h3>{item.model}</h3>
                        <p>{formatPrice(item.price)}</p>

                        <div className="cart-quantity">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.model}`}
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                          >
                            −
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.model}`}
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                          >
                            +
                          </button>
                        </div>

                        <button
                          className="cart-remove"
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                        >
                          Remove
                        </button>
                      </div>

                      <p className="cart-item-total">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </article>
                  );
                })}
              </div>

              <aside className="cart-summary">
                <h2>Order summary</h2>

                <div className="cart-summary-line">
                  <span>Selected items</span>
                  <span>{selectedCount} of {cartCount}</span>
                </div>

                <div className="cart-summary-line">
                  <span>Selected subtotal</span>
                  <strong>{formatPrice(selectedSubtotal)}</strong>
                </div>

                {selectedSubtotal !== subtotal && (
                  <div className="cart-summary-line">
                    <span>Bag total</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                )}

                <p className="cart-demo-note">
                  This is a demonstration catalogue. Final prices and availability
                  must be confirmed with the store.
                </p>

                <button
                  className={`button button-gold cart-checkout-button${!hasSelection ? ' disabled' : ''}`}
                  onClick={handleCheckout}
                  disabled={!hasSelection}
                  aria-disabled={!hasSelection}
                >
                  {hasSelection
                    ? `Checkout (${formatPrice(selectedSubtotal)})`
                    : 'Select items to checkout'}
                </button>

                <Link className="cart-continue-link" to="/collections">
                  Continue shopping
                </Link>
              </aside>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

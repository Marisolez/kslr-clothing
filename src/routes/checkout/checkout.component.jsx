import { useContext } from "react";
import { CartContext } from "../../contexts/cart.context";
import "./checkout.styles.scss";
import CheckoutItem from "../../components/checkout-item/checkout-item.component";

const Checkout = () => {
  const { cartItems, cartTotal } = useContext(CartContext);
  return (
    <>
      <div className="checkout-container">
        <h2>Checkout page</h2>
        <div className="checkout-header">
          <div className="header-block">
            <span>Product</span>
          </div>
          <div className="header-block">
            <span>Description</span>
          </div>
          <div className="header-block">
            <span>Quantity</span>
          </div>
          <div className="header-block">
            <span>Price</span>
          </div>
          <div className="header-block">
            <span>Remove</span>
          </div>
        </div>
        {cartItems.map((cartItem) => {
            // const { id, name, price, quantity } = cartItem;
            return (
              <CheckoutItem key={cartItem.id} cartItem={cartItem}/>
              // <div key={id}>
              //   <h2>{name}</h2>
              //   <span>{price}</span>
              //   <span onClick={(() =>removeItemFromCart(cartItem))}>{" ◀ "}</span>
              //   <span >{quantity}</span>
              //   <span onClick={(() =>addItemToCart(cartItem))}>{" ▶ "}</span>
              //   <span>X</span>
              // </div>
            );
          })}
        <span className="total">Total: {cartTotal}$</span>
      </div>
    </>
  );
};

export default Checkout;

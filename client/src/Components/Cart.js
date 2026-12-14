import { Container, Row, Col, Input, Button } from "reactstrap";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { useState } from "react";
import { removeFromCart, toggleSelected, setQuantity, checkout } from "../Features/CartSlice";
import { getProducts } from "../Features/ProductSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const [receipt, setreceipt] = useState(null);

  // total of the items that have the checkbox ticked
  const selected = items.filter((item) => item.selected);
  const subtotal = selected.reduce((sum, item) => sum + item.finalPrice * item.quantity, 0);
  const total = subtotal * 1.05; // 5% VAT

  const handleCheckout = async () => {
    try {
      const result = await dispatch(checkout(selected)).unwrap();
      setreceipt(result); // the server calculated this total
      dispatch(getProducts()); // refresh the stock
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Container>
      <h1 className="page-title">Cart</h1>
      <Row className="justify-content-center">
        <Col md={9} lg={7}>
          {receipt && (
            <div className="alert alert-success">
              {receipt.msg} Total paid: <strong>{receipt.total.toFixed(3)} OMR</strong>
            </div>
          )}
          {items.length === 0 && (
            <p className="text-center">Your cart is empty. <Link to="/products">Browse products</Link></p>
          )}

          {items.map((item) => (
            <div className="cart-row" key={item._id}>
              <Input
                type="checkbox"
                aria-label={"Select " + item.name}
                checked={item.selected}
                onChange={() => dispatch(toggleSelected(item._id))}
              />
              <div className="flex-grow-1">
                <strong>{item.name}</strong>
                <div className="small">{item.finalPrice.toFixed(3)} OMR each</div>
              </div>
              <Input
                type="number"
                min="1"
                max={item.stock}
                className="qty"
                aria-label={"Quantity of " + item.name}
                value={item.quantity}
                onChange={(e) => dispatch(setQuantity({ id: item._id, quantity: parseInt(e.target.value, 10) }))}
              />
              <Button size="sm" color="danger" outline onClick={() => dispatch(removeFromCart(item._id))}>×</Button>
            </div>
          ))}

          <div className="total-box">
            <div className="d-flex justify-content-between"><span>Subtotal</span><span>{subtotal.toFixed(3)} OMR</span></div>
            <div className="d-flex justify-content-between"><span>VAT (5%)</span><span>{(subtotal * 0.05).toFixed(3)} OMR</span></div>
            <div className="d-flex justify-content-between fw-bold"><span>Total</span><span>{total.toFixed(3)} OMR</span></div>
          </div>
          <div className="text-center mt-3">
            <Button className="btn-white" disabled={selected.length === 0} onClick={handleCheckout}>Checkout</Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Cart;

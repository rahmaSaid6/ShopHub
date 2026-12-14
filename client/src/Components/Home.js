import { Container, Row, Col, Button } from "reactstrap";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FaChartBar } from "react-icons/fa";
import { getProducts } from "../Features/ProductSlice";
import Location from "./Location";

// Dashboard page
const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const products = useSelector((state) => state.products.products);
  const name = useSelector((state) => state.users.user?.name);
  const cartCount = useSelector((state) => state.cart.items.length);

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  const inStock = products.filter((p) => p.inStock).length;
  let average = 0;
  if (products.length > 0) {
    average = products.reduce((sum, p) => sum + p.finalPrice, 0) / products.length;
  }

  return (
    <Container>
      <h1 className="page-title">Dashboard</h1>
      <p className="text-center">Welcome, {name}!</p>
      <Row className="text-center g-3 mb-3">
        <Col md={3}><div className="stat-card"><h3>{products.length}</h3>Products</div></Col>
        <Col md={3}><div className="stat-card"><h3>{inStock}</h3>In stock</div></Col>
        <Col md={3}><div className="stat-card"><h3>{average.toFixed(3)}</h3>Average price (OMR)</div></Col>
        <Col md={3}><div className="stat-card"><h3>{cartCount}</h3>Items in cart</div></Col>
      </Row>
      <Row className="justify-content-center align-items-center">
        <Col md={5} className="text-center"><div className="big-icon huge"><FaChartBar /></div></Col>
        <Col md={5}><div className="glass-card"><Location /></div></Col>
      </Row>
      <div className="text-center mt-4">
        <Button className="btn-white" onClick={() => navigate("/products")}>Go to Products</Button>
      </div>
    </Container>
  );
};

export default Home;

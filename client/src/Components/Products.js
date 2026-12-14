import { Container, Row, Col, Input, Label, FormGroup } from "reactstrap";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProducts, setSearch } from "../Features/ProductSlice";
import { addToCart } from "../Features/CartSlice";
import ProductCard from "./ProductCard";

const Products = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.products);
  const search = useSelector((state) => state.products.search);
  const isAdmin = useSelector((state) => state.users.user?.role === "admin");

  // filters
  const [category, setcategory] = useState("All");
  const [availability, setavailability] = useState("all"); // radio buttons
  const [featuredOnly, setfeaturedOnly] = useState(false); // checkbox
  const [after, setafter] = useState(""); // date

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  const shown = products.filter((p) => {
    const text = (p.name + " " + p.description).toLowerCase();
    if (!text.includes(search.toLowerCase())) return false;
    if (category !== "All" && p.category !== category) return false;
    if (availability === "instock" && !p.inStock) return false;
    if (featuredOnly && !p.featured) return false;
    if (after && new Date(p.releaseDate) < new Date(after)) return false;
    return true;
  });

  return (
    <Container>
      <h1 className="page-title">Products</h1>

      <div className="glass-card mb-4">
        <Row className="g-3">
          <Col md={3}>
            <Label for="category">Category</Label>
            <Input id="category" type="select" value={category} onChange={(e) => setcategory(e.target.value)}>
              <option>All</option>
              <option>Electronics</option>
              <option>Books</option>
              <option>Clothing</option>
              <option>Home</option>
              <option>Sports</option>
            </Input>
          </Col>
          <Col md={3}>
            <Label for="after">Released after</Label>
            <Input id="after" type="date" value={after} onChange={(e) => setafter(e.target.value)} />
          </Col>
          <Col md={3}>
            <FormGroup check>
              <Input id="all" type="radio" name="availability" checked={availability === "all"} onChange={() => setavailability("all")} />
              <Label check for="all">All products</Label>
            </FormGroup>
            <FormGroup check>
              <Input id="instock" type="radio" name="availability" checked={availability === "instock"} onChange={() => setavailability("instock")} />
              <Label check for="instock">In stock only</Label>
            </FormGroup>
          </Col>
          <Col md={3}>
            <FormGroup check>
              <Input id="featured" type="checkbox" checked={featuredOnly} onChange={(e) => setfeaturedOnly(e.target.checked)} />
              <Label check for="featured">Featured only</Label>
            </FormGroup>
          </Col>
        </Row>
        {search && (
          <p className="mt-3 mb-0">
            Search: <strong>{search}</strong>{" "}
            <button className="link-btn" onClick={() => dispatch(setSearch(""))}>clear</button>
          </p>
        )}
      </div>

      {shown.length === 0 && (
        <p className="text-center">
          No products found.{" "}
          {isAdmin && products.length === 0 && <Link to="/add-product">Add the first product</Link>}
        </p>
      )}

      <Row className="g-3">
        {shown.map((p) => (
          <Col key={p._id} sm={6} lg={4}>
            <ProductCard product={p} isAdmin={isAdmin} onAddToCart={(product) => dispatch(addToCart(product))} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Products;

import { Container, Row, Col } from "reactstrap";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addProduct } from "../Features/ProductSlice";
import ProductForm from "./ProductForm";

const emptyProduct = {
  name: "",
  description: "",
  price: "",
  discount: 0,
  quantity: 1,
  category: "Electronics",
  condition: "New",
  featured: false,
  releaseDate: new Date().toISOString().slice(0, 10),
};

const AddProduct = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = async (formData) => {
    try {
      await dispatch(addProduct(formData)).unwrap();
      alert("Product added successfully!");
      navigate("/products");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Container>
      <h1 className="page-title">Add Product</h1>
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <ProductForm defaultValues={emptyProduct} onSubmit={onSubmit} buttonText="Add Product" />
        </Col>
      </Row>
    </Container>
  );
};

export default AddProduct;

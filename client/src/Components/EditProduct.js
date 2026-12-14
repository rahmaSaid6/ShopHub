import { Container, Row, Col, Input, Label, Button } from "reactstrap";
import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { getProducts, updateProduct, deleteProduct } from "../Features/ProductSlice";
import ProductForm from "./ProductForm";

const EditProduct = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const products = useSelector((state) => state.products.products);

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  // the product chosen in the drop down (first product if none is chosen)
  const current = id ? products.find((p) => p._id === id) : products[0];

  const defaults = useMemo(() => {
    if (!current) return undefined;
    return {
      name: current.name,
      description: current.description,
      price: current.price,
      discount: current.discount,
      quantity: current.quantity,
      category: current.category,
      condition: current.condition,
      featured: current.featured,
      releaseDate: current.releaseDate.slice(0, 10),
    };
  }, [current]);

  const onSave = async (formData) => {
    try {
      await dispatch(updateProduct({ id: current._id, formData: formData })).unwrap();
      alert("Changes saved!");
    } catch (error) {
      console.log(error);
    }
  };

  const onDelete = async () => {
    if (window.confirm("Delete " + current.name + "?")) {
      try {
        await dispatch(deleteProduct(current._id)).unwrap();
        navigate("/products");
      } catch (error) {
        console.log(error);
      }
    }
  };

  return (
    <Container>
      <h1 className="page-title">Edit Product</h1>
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <div className="glass-card mb-3">
            <Label for="pick">Choose a product</Label>
            <Input
              id="pick"
              type="select"
              value={current ? current._id : ""}
              onChange={(e) => navigate("/edit-product/" + e.target.value)}
            >
              {products.map((p) => (
                <option key={p._id} value={p._id}>{p.name}</option>
              ))}
            </Input>
          </div>
          {current ? (
            <ProductForm defaultValues={defaults} currentImage={current.image} onSubmit={onSave} buttonText="Save Changes">
              <Button type="button" color="danger" onClick={onDelete}>Delete Product</Button>
            </ProductForm>
          ) : (
            <p className="text-center">No products to edit yet. Add one first.</p>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default EditProduct;

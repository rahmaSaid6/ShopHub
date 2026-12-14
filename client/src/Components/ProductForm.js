import { Form, FormGroup, Label, Row, Col, Button } from "reactstrap";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { productSchemaValidation } from "../Validations/ProductValidations";

// Form used by both "Add Product" and "Edit Product".
// Controls: TextBox, Number box, DropDown, Radio buttons, Checkbox, Date, Button
const ProductForm = ({ defaultValues, currentImage, onSubmit, buttonText, children }) => {
  const [file, setfile] = useState(null); // the chosen picture

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(productSchemaValidation),
    defaultValues: defaultValues,
  });

  // when another product is chosen, fill the form with its values
  useEffect(() => {
    reset(defaultValues);
    setfile(null);
  }, [defaultValues, reset]);

  // put all the fields (and the picture) in a FormData to send them to the server
  const submit = (data) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("description", data.description || "");
    formData.append("price", data.price);
    formData.append("discount", data.discount);
    formData.append("quantity", data.quantity);
    formData.append("category", data.category);
    formData.append("condition", data.condition);
    formData.append("featured", data.featured ? "true" : "false");
    formData.append("releaseDate", data.releaseDate);
    if (file) {
      formData.append("image", file);
    }
    onSubmit(formData);
  };

  return (
    <Form className="glass-card" onSubmit={handleSubmit(submit)}>
      <FormGroup>
        <Label for="name">Name</Label>
        <input id="name" className="form-control" placeholder="Name" {...register("name")} />
        <p className="error">{errors.name?.message}</p>
      </FormGroup>
      <FormGroup>
        <Label for="description">Description</Label>
        <textarea id="description" rows={3} className="form-control" placeholder="Description" {...register("description")} />
        <p className="error">{errors.description?.message}</p>
      </FormGroup>
      <Row>
        <Col md={4}>
          <FormGroup>
            <Label for="price">Price (OMR)</Label>
            <input id="price" type="number" step="0.001" className="form-control" {...register("price")} />
            <p className="error">{errors.price?.message}</p>
          </FormGroup>
        </Col>
        <Col md={4}>
          <FormGroup>
            <Label for="discount">Discount (%)</Label>
            <input id="discount" type="number" className="form-control" {...register("discount")} />
            <p className="error">{errors.discount?.message}</p>
          </FormGroup>
        </Col>
        <Col md={4}>
          <FormGroup>
            <Label for="quantity">Quantity</Label>
            <input id="quantity" type="number" className="form-control" {...register("quantity")} />
            <p className="error">{errors.quantity?.message}</p>
          </FormGroup>
        </Col>
      </Row>
      <Row>
        <Col md={6}>
          <FormGroup>
            <Label for="category">Category</Label>
            <select id="category" className="form-select" {...register("category")}>
              <option>Electronics</option>
              <option>Books</option>
              <option>Clothing</option>
              <option>Home</option>
              <option>Sports</option>
            </select>
          </FormGroup>
        </Col>
        <Col md={6}>
          <FormGroup>
            <Label for="releaseDate">Release date</Label>
            <input id="releaseDate" type="date" className="form-control" {...register("releaseDate")} />
            <p className="error">{errors.releaseDate?.message}</p>
          </FormGroup>
        </Col>
      </Row>
      <FormGroup>
        <Label for="image">Product picture</Label>
        {currentImage && !file && (
          <img src={"http://localhost:3001/uploads/" + currentImage} alt="current" className="thumb" />
        )}
        <input
          id="image"
          type="file"
          accept="image/*"
          className="form-control"
          onChange={(e) => setfile(e.target.files[0] || null)}
        />
      </FormGroup>
      <FormGroup>
        <Label className="d-block">Condition</Label>
        <input type="radio" id="new" value="New" className="form-check-input" {...register("condition")} />{" "}
        <Label for="new" className="me-3">New</Label>
        <input type="radio" id="used" value="Used" className="form-check-input" {...register("condition")} />{" "}
        <Label for="used">Used</Label>
      </FormGroup>
      <FormGroup>
        <input type="checkbox" id="featured" className="form-check-input" {...register("featured")} />{" "}
        <Label for="featured">Featured product</Label>
      </FormGroup>
      <div className="text-center">
        <Button className="btn-cyan" type="submit">{buttonText}</Button>
        <div className="mt-2">{children}</div>
      </div>
    </Form>
  );
};

export default ProductForm;

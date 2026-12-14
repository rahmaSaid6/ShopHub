import {Form,FormGroup,Input,Label,Button,Container,Row,Col,} from "reactstrap";
import {userSchemaValidation} from "../Validations/UserValidations";
import {useForm} from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useDispatch } from "react-redux";
import { registerUser} from "../Features/UserSlice";
import { useNavigate, Link } from "react-router-dom";
import { FaCloudUploadAlt } from "react-icons/fa";

const Register = () => {
const dispatch = useDispatch();
const navigate = useNavigate();
const{register,
      handleSubmit,
      formState :{errors},
} = useForm({
  resolver:yupResolver(userSchemaValidation)
});
const onSubmit = async (data)=>
{
  try
  {
    const userData= {
      name:data.name,
      email:data.email,
      password:data.password,
    }
    await dispatch(registerUser(userData)).unwrap();
    alert("Inserted the information Successfully!");
    navigate("/login");
  }
  catch(error)
  {
    console.log(error);
  }
  
}

  return (
    <Container fluid>
      <Row className="justify-content-center">
        <Col md={5} lg={4}>
          <Form className="glass-card" onSubmit={handleSubmit(onSubmit)}>
            <div className="big-icon"><FaCloudUploadAlt /></div>
              <FormGroup className="form-group">
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  placeholder="Username"
                  {...register("name")}
                />
                <p className="error">{errors.name?.message}</p>
              </FormGroup>
              <FormGroup className="form-group">
                <input
                  type="text"
                  className="form-control"
                  id="email"
                  placeholder="Email"
                  {...register("email")}
                />
                <p className="error">{errors.email?.message}</p>
              </FormGroup>
              <FormGroup className="form-group">
                <input
                  type="password"
                  className="form-control"
                  id="password"
                  placeholder="Password"      
                  {...register("password")}          
                />
                 <p className="error">{errors.password?.message}</p>
              </FormGroup>
              <FormGroup className="form-group">
                <input
                  type="password"
                  className="form-control"
                  id="confirmPassword"
                  placeholder="Confirm password"     
                  {...register("confirmPassword")}           
                />    
                <p className="error">{errors.confirmPassword?.message}</p>             
              </FormGroup>
              <div className="text-center">
                <Button className="btn-cyan">Register</Button>
              </div>
              <p className="smalltext text-center mt-3">
                Already registered? <Link to="/login">Log in.</Link>
              </p>
          </Form>
        </Col>
      </Row>
      
    </Container>
  );
};
export default Register;

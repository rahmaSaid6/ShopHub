import { Container,Form,FormGroup,Input,Label,Button, Row,Col} from "reactstrap";
import { FaCloudUploadAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { login } from "../Features/UserSlice";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
const Login = () => {
const [email,setemail] = useState("");
const [password,setpassword] = useState("");
const dispatch = useDispatch();
const navigate = useNavigate();
const user = useSelector((state) => state.users.user);
const isSuccess = useSelector((state) => state.users.isSuccess);


const handleLogin = async () => {
    const userData = {
        email: email,
        password: password,
    };

    try {
        await dispatch(login(userData)).unwrap();
    }
    catch (error) {
        console.log(error);
    }
};

useEffect(() => {
    if (isSuccess && user && user.email) {
        navigate("/");
    }
    
}, [user, isSuccess, navigate]);


  return (
    <div>
      <Container>
      <Row className="justify-content-center">
        <Col md={5} lg={4}>
        <Form className="glass-card">
        <div className="big-icon"><FaCloudUploadAlt /></div>
        <FormGroup>
          <Label for="email">
        Email
      </Label>
        <Input
          id="email"
          name="email"
          placeholder="Enter email..."
          type="email"
          onChange={(e)=>setemail(e.target.value)}
        />
        </FormGroup>
        <FormGroup>
          <Label for="password">
        Password
      </Label>
        <Input
          id="password"
          name="password"
          placeholder="Enter password..."
          type="password"
          onChange={(e)=>setpassword(e.target.value)}
        />
        </FormGroup>          
        <div className="text-center">
          <Button className="btn-cyan" onClick={()=>handleLogin()}> Log in </Button>
        </div>
        <p className="smalltext text-center mt-3">
              No Account? <Link to="/register">Sign Up now.</Link>
        </p>
        </Form>
        </Col>
      </Row>
      </Container>   
    </div>
  );
};

export default Login;

import "./App.css";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import Home from "./Components/Home";
import Login from "./Components/Login";
import Register from "./Components/Register";
import Products from "./Components/Products";
import AddProduct from "./Components/AddProduct";
import EditProduct from "./Components/EditProduct";
import Cart from "./Components/Cart";
import About from "./Components/About";
import Profile from "./Components/Profile";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container,Row,Col } from "reactstrap";
import {BrowserRouter as Router,Routes,Route} from "react-router-dom";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
const App = () => {
  const email = useSelector((state) => state.users.user?.email);
  const isAdmin = useSelector((state) => state.users.user?.role === "admin");
  return (
    <>
    <Container>
      <Router>
              <Row>
          {email ? (
            <>
              <Header />
            </>
          ) : null}
        </Row>

      <Row className="main">
        <Routes>
          <Route
          path="/"
          element={email ? <Home /> : <Navigate to="/login" />}
          />
          <Route path="/login" element={<Login/>}></Route>
          <Route path = "/register" element={<Register/>}></Route>
          <Route path="/products" element={email ? <Products /> : <Navigate to="/login" />} />
          <Route path="/add-product" element={email ? (isAdmin ? <AddProduct /> : <Navigate to="/products" />) : <Navigate to="/login" />} />
          <Route path="/edit-product" element={email ? (isAdmin ? <EditProduct /> : <Navigate to="/products" />) : <Navigate to="/login" />} />
          <Route path="/edit-product/:id" element={email ? (isAdmin ? <EditProduct /> : <Navigate to="/products" />) : <Navigate to="/login" />} />
          <Route path="/cart" element={email ? <Cart /> : <Navigate to="/login" />} />
          <Route path="/profile" element={email ? <Profile /> : <Navigate to="/login" />} />
          <Route path="/about" element={email ? <About /> : <Navigate to="/login" />} />
        </Routes>
      </Row>
      <Row>
          {email ? (
            <>
              <Footer />
            </>
          ) : null}
      </Row>

      </Router>
    </Container>
      
    </>
  );
};

export default App;

import { Container, Nav,NavItem, Navbar, Form, Input, Button} from "reactstrap";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaShoppingBag, FaSearch } from "react-icons/fa";
import { logout } from "../Features/UserSlice";
import { clearCart } from "../Features/CartSlice";
import { setSearch } from "../Features/ProductSlice";
import defaultUser from "../Images/user.png";

const Header = () => {
const dispatch = useDispatch();
const navigate = useNavigate();
const [term,setterm] = useState("");
const cartCount = useSelector((state) => state.cart.items.length);
const isAdmin = useSelector((state) => state.users.user?.role === "admin");
const user = useSelector((state) => state.users.user);
const picURL = user?.profilePic ? "http://localhost:3001/uploads/" + user.profilePic : defaultUser;

const handlelogout = async () => {
  dispatch(logout());
  dispatch(clearCart());
  await new Promise((resolve) => setTimeout(resolve, 100));
  navigate("/login"); //redirect to login page route.
};

// search box: save the text in Redux and open the products page
const handleSearch = (e) => {
  e.preventDefault();
  dispatch(setSearch(term));
  navigate("/products");
};

  return (
    <Container>
      <Navbar className="my-link">
        <Nav>
          <NavItem>
            <Link to="/" className="my-link brand">
               <FaShoppingBag /> ShopHub
            </Link>
          </NavItem>
          <NavItem>
            <Link to="/products" className="my-link">
               Products
            </Link>
          </NavItem> 
          {isAdmin && (
            <>
              <NavItem>
                <Link to="/add-product" className="my-link">
                  Add Product
                </Link>
              </NavItem>
              <NavItem>
                <Link to="/edit-product" className="my-link">
                  Edit Product
                </Link>
              </NavItem>
            </>
          )}
          <NavItem>
            <Link to="/cart" className="my-link">
              Cart ({cartCount})
            </Link>
          </NavItem> 
          <NavItem>
            <Link to="/about" className="my-link">
              About
            </Link>
          </NavItem> 
          <NavItem>
            <Link to="/profile" className="my-link">
              <img src={picURL} alt="avatar" className="avatar-small" /> {user?.name}
            </Link>
          </NavItem>
          <NavItem>
            <Link onClick={handlelogout} className="my-link">Logout</Link>
          </NavItem>  
        </Nav>
        <Form className="search-form" onSubmit={handleSearch}>
          <Input
            type="search"
            placeholder="Search products..."
            aria-label="Search"
            value={term}
            onChange={(e)=>setterm(e.target.value)}
          />
          <Button color="info" type="submit"><FaSearch /></Button>
        </Form>
      </Navbar>

    </Container>
  );
};

export default Header;

import React from "react";
import { Form, FormGroup, Input, Label, Button, Container, Row, Col } from "reactstrap";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateUserProfile } from "../Features/UserSlice";
import defaultUser from "../Images/user.png";

const Profile = () => {
  const user = useSelector((state) => state.users.user);
  const dispatch = useDispatch();

  const [userName, setUserName] = useState("");
  const [pwd, setPwd] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [profilePic, setProfilePic] = useState(null);

  useEffect(() => {
    if (user) {
      setUserName(user.name || "");
    }
  }, [user]);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setProfilePic(file);
    }
  };

  const handleUpdate = async (event) => {
    event.preventDefault();

    if (pwd && pwd !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      let imageData = null;

      // read the picture as base64 text so it can be sent inside the JSON
      if (profilePic) {
        imageData = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.readAsDataURL(profilePic);
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
        });
      }

      const userData = {
        email: user.email,
        name: userName,
        password: pwd,
        profilePic: imageData,
      };

      await dispatch(updateUserProfile(userData)).unwrap();
      setPwd("");
      setConfirmPassword("");
      setProfilePic(null);
      alert("Profile updated successfully!");
    } catch (error) {
      console.log(error);
    }
  };

  // shows the new picture before saving, else the saved one, else the default image
  let picURL = defaultUser;
  if (profilePic) {
    picURL = URL.createObjectURL(profilePic);
  } else if (user?.profilePic) {
    picURL = "http://localhost:3001/uploads/" + user.profilePic;
  }

  return (
    <Container>
      <h1 className="page-title">Profile</h1>
      <Row className="justify-content-center">
        <Col md={7} lg={5}>
          <Form className="glass-card" onSubmit={handleUpdate}>
            <img src={picURL} alt="Profile" className="avatar-big" />
            <p className="text-center">
              {user?.email} {user?.role === "admin" && <span className="badge bg-info">Admin</span>}
            </p>

            <FormGroup>
              <Label for="profilePic">Profile Picture</Label>
              <Input id="profilePic" type="file" accept="image/*" onChange={handleFileChange} />
            </FormGroup>
            <FormGroup>
              <Label for="name">Name</Label>
              <Input id="name" type="text" value={userName} onChange={(e) => setUserName(e.target.value)} />
            </FormGroup>
            <FormGroup>
              <Label for="password">New Password</Label>
              <Input id="password" type="password" value={pwd} onChange={(e) => setPwd(e.target.value)} placeholder="Leave empty to keep it" />
            </FormGroup>
            <FormGroup>
              <Label for="confirmPassword">Confirm New Password</Label>
              <Input id="confirmPassword" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
            </FormGroup>
            <div className="text-center">
              <Button type="submit" className="btn-cyan">Update Profile</Button>
            </div>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default Profile;

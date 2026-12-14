import React from "react"; 
import userImage from "../Images/user.png"; 

const team = [
  { name: "Rahma Said", email: "rahmah.said@utas.edu.om", role: "Front-end developer" },
  { name: "Maryam Suliman", email: "maryam.suliman@utas.edu.om", role: "Server-side developer" },
  { name: "Both", email: "student3@utas.edu.om", role: "Database designer" },
];


const references = [
  "React documentation - https://react.dev",
  "Redux Toolkit documentation - https://redux-toolkit.js.org",
  "Reactstrap - https://reactstrap.github.io",
  "React Hook Form - https://react-hook-form.com",
  "Express - https://expressjs.com",
  "Mongoose - https://mongoosejs.com/docs",
];

const About = () => {
  return (
    <div className="container">
      <h1 align= "center" className="page-title">About this project</h1>
      <p>ShopHub is a product management web application built with the MERN stack for CSSE4103.</p>

      <h2>Development team</h2>
      <ul>
        {team.map((member) => (
          <li key={member.name} data-testid="member">
            <strong>{member.name}</strong> - {member.role} ({member.email})
          </li>
        ))}
      </ul>

      <h2>References</h2>
      <ul>
        {references.map((ref) => (
          <li key={ref}>{ref}</li>
        ))}
      </ul>

      <img src={userImage} alt="devimage" className="userImage"/>
      <button>Contact developer</button>
    </div>
  );
};

export default About;

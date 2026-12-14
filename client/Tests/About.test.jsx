import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import About from "../src/Components/About";
import React from "react";

describe("About", () => {
  it("should render the About component", () => {
    render(<About />);
    const aboutElement = screen.getByRole("heading", {level: 1,});
    expect(aboutElement).toBeDefined();
  });
  it("should have the text about", () => {
      render(<About />);
      const text = screen.queryByText(/about/i); 
      expect(text).toBeDefined();
  }); 

  it("should render the delevoper image", () =>{
    render(<About/>);
    const image = screen.getByRole("img");
    expect(image).toBeDefined();
  });
  it("should to have correct attrubite", () =>{
    render(<About/>);
    const image = screen.getByRole("img");
    expect(image.getAttribute("alt")).toBe("devimage");
  });
  it("should to have correct Css", () =>{
    render(<About/>);
    const image = screen.getByRole("img");
    expect(image.classList.contains("userImage")).toBe(true);
  });
    it("should to have correct button text", () =>{
    render(<About/>);
    const button= screen.getByRole("button");
    expect(button.textContent).toBe("Contact developer");
  });  
  it("should to have correct heading", () =>{
    render(<About/>);
    const head= screen.getByRole("heading", {level: 1});
    expect(head.getAttribute("align")).toBe("center");
  });


  it("should list the development team", () =>{
    render(<About/>);
    expect(screen.getAllByTestId("member").length).toBe(3);
  });
  it("should have a references section", () =>{
    render(<About/>);
    expect(screen.getByRole("heading", {name: "References"})).toBeDefined();
  });

});

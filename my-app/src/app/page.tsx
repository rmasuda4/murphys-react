/* eslint-disable @next/next/no-img-element */
"use client";

import "bootstrap/dist/css/bootstrap.min.css";
import '../style.css';
import { Container, Navbar, Nav } from "react-bootstrap";

const TopMenu = () => (
  <Navbar expand="lg" id="topMenu">
    <Container fluid>
      <Navbar.Brand href="#">
        <img 
          src="http://courses.ics.hawaii.edu/ics314f25/morea/ui-frameworks/murphyslogowhite.png"
          alt="Murphy's Logo"
          height="50"
        />
      </Navbar.Brand>
      
      <Navbar.Toggle aria-controls="navbarLinks" />
      
      <Navbar.Collapse id="navbarLinks">
        <Nav className="ms-auto d-flex align-items-center">
          <Nav.Link href="#" className="text-white">Home</Nav.Link>
          <Nav.Link href="#" className="text-white">About Us</Nav.Link>
          <Nav.Link href="#" className="text-white">St. Patrick&apos;s Day</Nav.Link>
          <Nav.Link href="#" className="text-white">To Go Ordering</Nav.Link>
          <Nav.Link href="#" className="text-white">
            <i className="fab fa-instagram"></i>
          </Nav.Link>
          <Nav.Link href="#" className="text-white">
            <i className="fab fa-facebook-f"></i>
          </Nav.Link>
          <Nav.Link href="#" className="text-white">
            <i className="fab fa-twitter"></i>
          </Nav.Link>
        </Nav>
      </Navbar.Collapse>
    </Container>
  </Navbar>
);

const HeroSection = () => (
  <div className="grad-background d-flex align-items-center justify-content-center">
    <div className="text-center text-white px-3">
      <h1>Now accepting reservations for St Patrick&apos;s Day</h1>
      <h2>Please call 808-531-0422 for reservations</h2>
      <h3>St Patrick&apos;s Day To-Go Orders can be ordered on our website menu.</h3>
    </div>
  </div>
);

const FooterSection = () => (
  <footer className="container-fluid text-white text-center p-4" id="footer">
    <div className="row">
      <div className="col-12 col-md-4">
        <h5>Lunch</h5>
        <p>Monday - Friday: 11:00am - 2:30pm<br />Saturday - Sunday: Not open</p>
      </div>
      <div className="col-12 col-md-4">
        <h5>Bar</h5>
        <p>Monday - Friday: From 11:00am to closing<br />Saturday - Sunday: Not open</p>
      </div>
      <div className="col-12 col-md-4">
        <h5>Dinner</h5>
        <p>Monday - Friday: 5:00pm - 9:00pm<br />Saturday - Sunday: Not open</p>
      </div>
    </div>
  </footer>
);

export default function Home() {
  return (
    <main>
      <TopMenu />
      <HeroSection />
      <FooterSection />
    </main>
  );
}
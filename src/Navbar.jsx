import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import { CiUser, CiSearch, CiHeart, CiShoppingCart } from "react-icons/ci";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { setSearchQuery } from "./Reducer/product_cart";

function Navbaheader() {
  const dispatch = useDispatch();
  const num_of_item = useSelector((state) => state.product_cart.product.reduce((acc, item) => acc + item.quantity, 0));
  const num_of_favourites = useSelector((state) => state.product_cart.favourites?.length || 0);
  const searchQuery = useSelector((state) => state.product_cart.searchQuery || "");

  const handleSearchChange = (e) => {
    dispatch(setSearchQuery(e.target.value));
  };

  return (
    <>
      <Navbar expand="lg" className="bg-white fontfamily border-bottom py-2 shadow-sm sticky-top">
        <Container className="d-flex align-items-center justify-content-between flex-wrap">
          {/* Logo / Brand */}
          <Link to="/" className="text-decoration-none text-dark order-1">
            <h2 className="mb-0 font-weight-bold" style={{ letterSpacing: "1.5px" }}>
              U R S T O R E
            </h2>
          </Link>

          {/* Collapsible Mobile Toggle Button */}
          <Navbar.Toggle aria-controls="basic-navbar-nav" className="order-2 order-lg-3 shadow-none border-0" />

          {/* Search Input Area */}
          <div className="search-container flex-grow-1 mx-lg-4 mx-md-3 order-3 order-lg-2 w-100 w-lg-auto my-2 my-lg-0 px-2 px-lg-0" style={{ maxWidth: "450px" }}>
            <InputGroup className="rounded-pill overflow-hidden border">
              <InputGroup.Text className="bg-light border-0 pe-1">
                <CiSearch className="fs-5 text-muted" />
              </InputGroup.Text>
              <Form.Control
                type="search"
                placeholder="Search products, categories, brands..."
                className="bg-light border-0 shadow-none ps-2 py-2 fs-6"
                value={searchQuery}
                onChange={handleSearchChange}
              />
            </InputGroup>
          </div>

          {/* Action Icons and Navigation Links */}
          <Navbar.Collapse id="basic-navbar-nav" className="order-4 order-lg-4 justify-content-end flex-grow-0 w-100 w-lg-auto">
            <Nav className="flex-row justify-content-center align-items-center mt-2 mt-lg-0 gap-2 gap-lg-3 w-100 w-lg-auto">
              <Link to="/Register" className="text-dark p-2 d-flex align-items-center position-relative nav-icon-link">
                <CiUser className="fs-4 icn-hover" />
              </Link>
              
              <Link to="/favourite" className="text-dark p-2 d-flex align-items-center position-relative nav-icon-link">
                <CiHeart className="fs-4 icn-hover" />
                {num_of_favourites > 0 && (
                  <span className="position-absolute badge rounded-pill bg-danger" style={{ top: "2px", right: "-2px", fontSize: "10px", padding: "3px 6px" }}>
                    {num_of_favourites}
                  </span>
                )}
              </Link>

              <Link to="/Cart" className="text-dark p-2 d-flex align-items-center position-relative nav-icon-link">
                <CiShoppingCart className="fs-4 icn-hover" />
                {num_of_item > 0 && (
                  <span className="position-absolute badge rounded-pill bg-danger" style={{ top: "2px", right: "-2px", fontSize: "10px", padding: "3px 6px" }}>
                    {num_of_item}
                  </span>
                )}
              </Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}

export default Navbaheader;

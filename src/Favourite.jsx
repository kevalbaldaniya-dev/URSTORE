import React, { useState } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Spinner from 'react-bootstrap/Spinner';
import { GoStarFill } from 'react-icons/go';
import { FiTrash2, FiShoppingBag, FiHeart } from 'react-icons/fi';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart, removeFromFavourites } from './Reducer/product_cart';
import { useNavigate } from 'react-router-dom';

const Favourite = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const favourites = useSelector((state) => state.product_cart.favourites || []);
  const [loadingCartId, setLoadingCartId] = useState(null);

  const handleAddToCart = (item) => {
    setLoadingCartId(item.id);
    setTimeout(() => {
      dispatch(addToCart(item));
      setLoadingCartId(null);
      navigate("/Cart");
    }, 800);
  };

  const handleRemove = (id) => {
    dispatch(removeFromFavourites(id));
  };

  if (favourites.length === 0) {
    return (
      <Container className="text-center py-5 d-flex flex-column align-items-center justify-content-center" style={{ minHeight: "70vh" }}>
        <div className="mb-4 text-muted">
          <FiHeart size={80} style={{ color: "#d3d3d3" }} />
        </div>
        <h2 className="fw-bold mb-2">Your Wishlist is Empty</h2>
        <p className="text-muted mb-4" style={{ maxWidth: "400px" }}>
          Explore our collection and add your favorite items to your wishlist so you can find them easily later!
        </p>
        <button 
          onClick={() => navigate("/")} 
          className="btn-gold px-4 py-2 border-0 rounded shadow-sm text-white font-weight"
        >
          <FiShoppingBag className="me-2" /> Continue Shopping
        </button>
      </Container>
    );
  }

  // Helper for ratings
  const getRatingColor = (rating) => {
    if (rating >= 4.5) return '#038d63';
    if (rating >= 4.0) return '#30d3a2';
    if (rating >= 3.0) return '#d9db42';
    return '#eb2019';
  };

  return (
    <div className="cart-page min-vh-100 py-4">
      <Container>
        <div className="cart-header mb-4 border-bottom pb-3">
          <h2 className="fw-bold d-flex align-items-center gap-2">
            ❤️ My Wishlist
          </h2>
          <span className="item-count bg-gold text-white font-weight-bold px-3 py-1 rounded-pill" style={{ fontSize: "14px" }}>
            {favourites.length} {favourites.length === 1 ? 'item' : 'items'}
          </span>
        </div>

        <Row className="g-4">
          {favourites.map((item) => {
            const price = parseFloat(item.price);
            const color = getRatingColor(item.rating || 0);

            return (
              <Col key={item.id} xs={12} sm={6} md={4} lg={3} className="d-flex">
                <Card className="cardhover w-100 flex-column justify-content-between p-2 rounded-3 border">
                  <div className="position-relative">
                    <button 
                      className="position-absolute top-0 end-0 border-0 bg-white rounded-circle p-2 shadow-sm text-danger remove-btn" 
                      onClick={() => handleRemove(item.id)}
                      style={{ zIndex: 10, margin: "5px" }}
                      title="Remove from Wishlist"
                    >
                      <FiTrash2 size={16} />
                    </button>
                    <Card.Img variant="top" src={item.thumbnail} style={{ height: "160px", objectFit: "contain" }} className="mb-2 p-1" />
                    <div className="px-2">
                      <p className="mb-1 fs-6 title-text-adjust text-left text-dark fw-bold">
                        {item.title}
                      </p>
                      <div className="text-left mt-2">
                        <div className="mb-1">
                          <span className="font-weight text-left me-2 fs-5 text-dark">
                            ${price.toFixed(2)}
                          </span>
                        </div>
                        <div className="mt-2">
                          <span className="border py-1 px-2 rounded rounded-pill capsule bg-white">
                            <b style={{ fontSize: "12px" }}>
                              <span style={{ color: color }}>
                                {item.rating} <GoStarFill />
                              </span>
                               / 5.00
                            </b>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <Card.Body className="text-center px-2 pt-3 pb-1 d-flex align-items-end justify-content-center">
                    <button 
                      onClick={() => handleAddToCart(item)} 
                      className="custom-btn2 w-100 d-flex align-items-center justify-content-center gap-2 rounded shadow-sm border-0 py-2 font-weight"
                      disabled={loadingCartId === item.id}
                      style={{ height: "40px" }}
                    >
                      {loadingCartId === item.id ? (
                        <>
                          <Spinner animation="border" size="sm" />
                          <span style={{ fontSize: "11px" }}>ADDING...</span>
                        </>
                      ) : (
                        <>
                          <FiShoppingBag /> ADD TO CART
                        </>
                      )}
                    </button>
                  </Card.Body>
                </Card>
              </Col>
            );
          })}
        </Row>
      </Container>
    </div>
  );
};

export default Favourite;

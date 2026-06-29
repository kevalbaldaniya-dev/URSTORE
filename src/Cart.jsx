import React, { useState } from 'react';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Container } from 'react-bootstrap';
import { GoStarFill } from 'react-icons/go';
import { FiMinus, FiPlus, FiTrash2, FiShoppingBag, FiTruck, FiShield } from 'react-icons/fi';

// 1. Import Redux Hooks and Actions
import { useSelector, useDispatch } from 'react-redux';
import { updateQuantity, removeFromCart } from './Reducer/product_cart'; // Adjust your path

const Cart = () => {
    const dispatch = useDispatch();
    
    // 2. Fetch cart items directly from Redux
    const cartItems = useSelector((state) => state.product_cart.product);
    const [imageLoaded, setImageLoaded] = useState({});

    // 3. Calculated values for ALL items in the cart  and in ()  acc = total num of item & item is current item
    const totalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);
    
    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    
    const discountAmount = cartItems.reduce((acc, item) => {
        const discount = item.discountPercentage || 0;
        return acc + ((item.price * item.quantity * discount) / 100);
    }, 0);

    const shipping = subtotal > 50 || cartItems.length === 0 ? 0 : 4.99;
    const tax = ((subtotal - discountAmount) * 0.08);
    const total = (subtotal - discountAmount + shipping + tax);

    // Dynamic rating color generator
    const getRatingColor = (rating) => {
        if (rating >= 4.5) return '#038d63';
        if (rating >= 4.0) return '#30d3a2';
        if (rating >= 3.0) return '#d9db42';
        return '#eb2019';
    };

    // Render stars
    const renderStars = (rating) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <GoStarFill
                    key={i}
                    style={{
                        color: i <= Math.round(rating) ? '#f5a623' : '#e0e0e0',
                        fontSize: '16px',
                        marginRight: '2px',
                        transition: 'color 0.3s ease'
                    }}
                />
            );
        }
        return stars;
    };

    // If cart is empty, show a fallback message
    if (cartItems.length === 0) {
        return (
            <Container className="text-center py-5">
                <h2>🛒 Your Cart is Empty</h2>
                <p>Add some products to see them here!</p>
            </Container>
        );
    }

    return (
        <div className="cart-page">
            <Container>
                {/* Cart Header */}
                <div className="cart-header">
                    <h2>🛒 Shopping Cart</h2>
                    <span className="item-count">{totalQuantity} {totalQuantity === 1 ? 'item' : 'items'}</span>
                </div>

                <Row className="g-4">
                    {/* Dynamic List of Products */}
                    <Col lg={8} xs={12}>
                        {cartItems.map((item) => (
                            <div className="cart-product-card mb-3" key={item.id}>
                                <Row className="g-0">
                                    {/* Product Image */}
                                    <Col lg={5} sm={12}>
                                        <div className="cart-img-wrapper h-100">
                                            {item.discountPercentage && (
                                                <span className="discount-badge">
                                                    -{Math.round(item.discountPercentage)}% OFF
                                                </span>
                                            )}
                                            <img
                                                className="h-100"
                                                src={item.thumbnail}
                                                alt={item.title || ''}
                                                onLoad={() => setImageLoaded(prev => ({ ...prev, [item.id]: true }))}
                                                style={{
                                                    opacity: imageLoaded[item.id] ? 1 : 0,
                                                    transition: 'opacity 0.5s ease'
                                                }}
                                            />
                                        </div>
                                    </Col>

                                    {/* Product Details */}
                                    <Col lg={7} sm={12}>
                                        <div className="cart-product-info">
                                            {item.category && (
                                                <span className="product-category">{item.category}</span>
                                            )}

                                            <h3 className="product-title">{item.title}</h3>
                                            <p className="product-desc">{item.description}</p>

                                            {/* Rating */}
                                            <div className="rating-row">
                                                <span
                                                    className="rating-score"
                                                    style={{ background: getRatingColor(item.rating) }}
                                                >
                                                    {item.rating || 0}
                                                </span>
                                                <span style={{ display: 'flex', alignItems: 'center' }}>
                                                    {renderStars(item.rating || 0)}
                                                </span>
                                                <span className="rating-text">({item.rating || 0} / 5.00)</span>
                                            </div>

                                            {/* Info Badges */}
                                            <div className="info-badges">
                                                {item.brand && (
                                                    <span className="info-badge">
                                                        <span className="badge-label">Brand</span> {item.brand}
                                                    </span>
                                                )}
                                                <span className="info-badge">
                                                    <span className="badge-label">Stock</span> {item.stock} left
                                                </span>
                                            </div>

                                            {/* Price */}
                                            <div className="price-section">
                                                <span className="price-current">${item.price?.toFixed(2)}</span>
                                                {item.discountPercentage > 0 && (
                                                    <>
                                                        <span className="price-original">
                                                            ${(item.price / (1 - item.discountPercentage / 100)).toFixed(2)}
                                                        </span>
                                                        <span className="price-save">
                                                            Save {Math.round(item.discountPercentage)}%
                                                        </span>
                                                    </>
                                                )}
                                            </div>

                                            {/* Quantity & Remove Handlers */}
                                            <div className="cart-actions-row">
                                                <div className="quantity-control">
                                                    <button
                                                        className="qty-btn"
                                                        onClick={() => dispatch(updateQuantity({ id: item.id, quantity: Math.max(1, item.quantity - 1) }))}
                                                    >
                                                        <FiMinus />
                                                    </button>
                                                    <span className="qty-value">{item.quantity}</span>
                                                    <button
                                                        className="qty-btn"
                                                        onClick={() => dispatch(updateQuantity({ id: item.id, quantity: Math.min(item.stock || 10, item.quantity + 1) }))}
                                                    >
                                                        <FiPlus />
                                                    </button>
                                                </div>
                                                <button 
                                                    className="remove-btn"
                                                    onClick={() => dispatch(removeFromCart(item.id))}
                                                >
                                                    <FiTrash2 /> Remove
                                                </button>
                                            </div>
                                        </div>
                                    </Col>
                                </Row>
                            </div>
                        ))}
                    </Col>

                    {/* Order Summary (Aggregated values) */}
                    <Col lg={4} xs={12}>
                        <div className="order-summary-card">
                            <div className="summary-title">
                                <FiShoppingBag className="icon" /> Order Summary
                            </div>

                            <div className="summary-row">
                                <span className="label">Subtotal ({totalQuantity} {totalQuantity === 1 ? 'item' : 'items'})</span>
                                <span className="value">${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="summary-row discount">
                                <span className="label">Total Discount</span>
                                <span className="value">-${discountAmount.toFixed(2)}</span>
                            </div>
                            <div className="summary-row shipping">
                                <span className="label">Shipping & Handling</span>
                                <span className="value">
                                    {shipping === 0 ? '✅ FREE' : `$${shipping.toFixed(2)}`}
                                </span>
                            </div>
                            <div className="summary-row">
                                <span className="label">Estimated Tax (8%)</span>
                                <span className="value">${tax.toFixed(2)}</span>
                            </div>

                            <hr className="summary-divider" />

                            <div className="summary-total">
                                <span className="label">Total</span>
                                <span className="value">${total.toFixed(2)}</span>
                            </div>

                            <button className="checkout-btn">
                                <FiShoppingBag /> PROCEED TO CHECKOUT
                            </button>

                            {/* Trust Badges */}
                            <div className="trust-badges">
                                <div className="trust-badge">
                                    <FiTruck className="trust-icon" />
                                    Free Delivery
                                </div>
                                <div className="trust-badge">
                                    <FiShield className="trust-icon" />
                                    Secure Pay
                                </div>
                                <div className="trust-badge">
                                    <span className="trust-icon">↩️</span>
                                    Easy Returns
                                </div>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}

export default Cart;
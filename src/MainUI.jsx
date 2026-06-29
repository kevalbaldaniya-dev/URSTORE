import React, { useState, useEffect } from "react";
import axios from "axios";
import Card from "react-bootstrap/Card";
import Spinner from "react-bootstrap/Spinner";
import { useNavigate } from "react-router-dom";
import { GoStarFill } from "react-icons/go";
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from "./Reducer/product_cart";

export default function MainUI() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  // State variables
  const [catdata, setcatdata] = useState([]);
  const [products, setProducts] = useState([]); // Kept strictly for storing the products array
  const [activeCategory, setActiveCategory] = useState(""); // Holds selected category slug
  const [loadingCartId, setLoadingCartId] = useState(null); // Track loader per product ID

  // Fetch searchQuery from Redux store
  const searchQuery = useSelector((state) => state.product_cart.searchQuery || "");

  // 1. Fetch Categories once on mount
  useEffect(() => {
    axios
      .get("https://dummyjson.com/products/categories")
      .then(function (response) {
        setcatdata(response.data);
      })
      .catch(function (error) {
        console.log(error);
      });
  }, []);

  // 2. Fetch Products dynamically when activeCategory changes
  useEffect(() => {
    let url = "https://dummyjson.com/products?limit=194"; // Default url (All products)
    
    if (activeCategory) {
      url = `https://dummyjson.com/products/category/${activeCategory}`; // Target category url
    }

    axios
      .get(url)
      .then(function (response) {
        setProducts(response.data.products || []);
      })
      .catch(function (error) {
        console.log(error);
      });
  }, [activeCategory]); // Triggers automatically whenever a category is clicked

  // Filter products by search query locally
  const filteredProducts = products.filter((item) => {
    const titleMatch = item.title?.toLowerCase().includes(searchQuery.toLowerCase());
    const categoryMatch = item.category?.toLowerCase().includes(searchQuery.toLowerCase());
    const brandMatch = item.brand?.toLowerCase().includes(searchQuery.toLowerCase());
    return titleMatch || categoryMatch || brandMatch;
  });

  const handleAddToCart = (item) => {
    setLoadingCartId(item.id);
    setTimeout(() => {
      dispatch(addToCart(item));
      setLoadingCartId(null);
      navigate(`/product/${item.id}`);
    }, 800); // 800ms loading simulator
  };

  return (
    <>
      <section className="w-100 bg-beige py-3 min-vh-100">
        <div className="container-fluid px-lg-5">
          <div className="row g-4">
            
            {/* Left Side: Sidebar - Hidden on mobile, sticky on desktop */}
            <div className="col-12 col-md-3 d-none d-md-block">
              <div className="bg-white rounded-3 shadow-sm p-3 sticky-sidebar">
                <h5 className="fw-bold mb-3 ps-2 border-start border-3 border-gold text-dark">
                  Categories
                </h5>
                <div className="category-list overflow-auto pe-1" style={{ maxHeight: "calc(100vh - 160px)" }}>
                  <button 
                    className={`text-start w-100 py-2 px-3 mb-2 rounded border-0 transition-all ${!activeCategory ? 'bg-gold text-white shadow-sm' : 'bg-transparent text-dark category-item-hover'}`}
                    onClick={() => setActiveCategory("")}
                  >
                    All Products
                  </button>
                  {catdata?.map((item, index) => {
                    const categorySlug = item.slug || item;
                    const categoryName = item.name || item;

                    return (
                      <button 
                        key={index}
                        className={`text-start w-100 py-2 px-3 mb-2 rounded border-0 transition-all ${activeCategory === categorySlug ? 'bg-gold text-white shadow-sm' : 'bg-transparent text-dark category-item-hover'}`} 
                        onClick={() => setActiveCategory(categorySlug)}
                      >
                        {categoryName}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Mobile Category Horizontal Scrollbar - Hidden on desktop */}
            <div className="col-12 d-block d-md-none sticky-top-categories py-2 px-1">
              <div className="d-flex align-items-center gap-2 overflow-auto py-1 px-2 scrollbar-none" style={{ whiteSpace: "nowrap" }}>
                <button 
                  className={`btn btn-sm rounded-pill px-3 py-2 shadow-sm ${!activeCategory ? 'btn-gold' : 'btn-outline-gold bg-white'}`}
                  onClick={() => setActiveCategory("")}
                >
                  All Products
                </button>
                {catdata?.map((item, index) => {
                  const categorySlug = item.slug || item;
                  const categoryName = item.name || item;

                  return (
                    <button 
                      key={index}
                      className={`btn btn-sm rounded-pill px-3 py-2 shadow-sm ${activeCategory === categorySlug ? 'btn-gold' : 'btn-outline-gold bg-white'}`} 
                      onClick={() => setActiveCategory(categorySlug)}
                    >
                      {categoryName}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Side: Products Grid */}
            <div className="col-12 col-md-9">
              <div className="row g-3 pt-2">
                {filteredProducts.length === 0 ? (
                  <div className="w-100 text-center py-5 bg-white rounded-3 shadow-sm my-2 px-3">
                    <h3 className="text-muted fw-bold">No products found</h3>
                    <p className="text-secondary mb-0">Try typing another keyword or choosing a different category.</p>
                  </div>
                ) : (
                  filteredProducts.map((item, index) => {
                    let price = parseInt(item.price);
                    let rating = item.rating;
                    let color;

                    if (rating >= 4.5) color = "#038d63";
                    else if (rating >= 4.0) color = "#30d3a2";
                    else if (rating >= 3.0) color = "#d9db42";
                    else color = "#eb2019";

                    return (
                      <div key={index} className="col-6 col-sm-4 col-lg-3 py-2 d-flex">
                        <Card className="cardhover w-100 flex-column justify-content-between p-2 rounded-3">
                          <div>
                            <Card.Img variant="top" className="mb-2 rounded-2" src={item.thumbnail} style={{ height: "160px", objectFit: "contain" }} />
                            <div className="px-2">
                              <p className="mb-1 fs-6 title-text-adjust text-left text-dark fw-bold">
                                {item.title}
                              </p>
                              <div className="text-left mt-2">
                                <div className="mb-1">
                                  <span className="font-weight text-left me-2 fs-5 text-dark">
                                    ${price}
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
                                "ADD TO CART"
                              )}
                            </button>
                          </Card.Body>
                        </Card>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
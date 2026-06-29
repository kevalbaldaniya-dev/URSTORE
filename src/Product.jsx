import React, { useEffect, useState } from 'react';
import axios from "axios";
import { IoCartOutline } from "react-icons/io5";
import { MdFavoriteBorder } from "react-icons/md";
import Card from "react-bootstrap/Card";
import Spinner from "react-bootstrap/Spinner";
import { GoStarFill } from "react-icons/go";
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux'
import { increment } from "./Reducer/cnt_cart";
import { addToCart, addToFavourites } from './Reducer/product_cart';

export default function Product() {
  // Corrected initial state to null instead of an empty array
  const [product, setproduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAddingFavourite, setIsAddingFavourite] = useState(false);
  const [isBuying, setIsBuying] = useState(false);
  const { no } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    axios
      // Fixed API URL: changed '/product/' to plural '/products/'  and "${no}" is used as product id 
      .get(`https://dummyjson.com/products/${no}`)
      .then(function (response) {
        setproduct(response.data);
        setLoading(false);
      })
      .catch(function (error) {
        console.log(error);
        setLoading(false);
      });
  }, [no]); // Tracks 'no' parameter changes

  // Safe Checkpoint: display loader while API fetching finishes
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: "70vh" }}>
        <Spinner animation="border" variant="secondary" />
        <h5 className="ms-3 text-secondary mb-0">Loading details...</h5>
      </div>
    );
  }

  if (!product) {
    return <div className="text-center mt-5"><h3>Product details unavailable.</h3></div>;
  }

  let rating = product.rating || 0;
  let color;

  if (rating >= 4.5) color = "#038d63";
  else if (rating >= 4.0) color = "#30d3a2";
  else if (rating >= 3.0) color = "#d9db42";
  else color = "#eb2019";

  const getProductData = () => {
    return {
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
      quantity: 1,
      discountPercentage: product.discountPercentage,
      rating: product.rating,
      stock: product.stock,
      brand: product.brand,
      category: product.category,
      images: product.images
    };
  };

  const handleAddToFavourite = () => {
    setIsAddingFavourite(true);
    setTimeout(() => {
      dispatch(addToFavourites(getProductData()));
      setIsAddingFavourite(false);
      navigate("/favourite");
    }, 800);
  };

  const handleBuyNow = () => {
    setIsBuying(true);
    setTimeout(() => {
      dispatch(increment());
      dispatch(addToCart(getProductData()));
      setIsBuying(false);
      navigate("/Cart");
    }, 800);
  };

  return (
    <>
      <section className="container relative py-4">
        <div className="w-100 h-100 row">
          <div className="col-12 col-md-6">
            <div className="w-100 h-100 px-2 border d-flex justify-content-center align-items-center" style={{ backgroundColor: "#fdfdfd", minHeight: "350px" }}>
              <img className="img-fluid" src={product.thumbnail} alt={product.title} style={{ objectFit: "contain", maxHeight: "350px" }} />
            </div>
            <div className="w-100 mt-3 d-flex gap-2">
              <button 
                className="w-50 custom-btn text-center d-flex align-items-center justify-content-center gap-2 py-2 fw-semibold"
                onClick={handleAddToFavourite}
                disabled={isAddingFavourite || isBuying}
              >
                {isAddingFavourite ? (
                  <>
                    <Spinner animation="border" size="sm" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    Add to Favourites <MdFavoriteBorder className="fs-5" />
                  </>
                )}
              </button>
              <button 
                className="w-50 custom-btn text-center d-flex align-items-center justify-content-center gap-2 py-2 fw-semibold" 
                onClick={handleBuyNow}
                disabled={isAddingFavourite || isBuying}
              >
                {isBuying ? (
                  <>
                    <Spinner animation="border" size="sm" />
                    <span>Buying...</span>
                  </>
                ) : (
                  <>
                    Buy now  <IoCartOutline className="fs-5" />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right side */}
          <div className="col-12 col-md-6">
            <div className="w-100">
              <div className="mb-3 w-100 p-3 bg-white border rounded">
                <h3>{product.title}</h3>
                <p className="text-muted">{product.description}</p>
                <div>
                  <p className="fs-3 pt-2">
                    <span className='fw-bold'>${product.price}</span>
                  </p>
                </div>
                <span className="border py-1 px-2 rounded rounded-pill capsule">
                  <b className="p-1">
                    <span style={{ color: color }}> {rating} <GoStarFill /></span> / 5.00
                  </b>
                </span>
              </div>

              <div className="mb-3 ps-3">
                <span className="fs-4 m-1">Select Size</span>
                <br />
                <p>
                  <span>
                    <button className="capsule-size p-2 mt-2">Free size</button>
                  </span>
                </p>
              </div>

              <Card body>
                <div className="w-100 d-flex justify-content-between align-items-center">
                  <p className="fs-4 mb-0">
                    <b>Product Highlight</b>
                  </p>
                  <p className="fs-4 curser mb-0" style={{ color: "rgb(203, 172, 112)" }}>
                    Copy
                  </p>
                </div>
                <br />
                <div className="w-100 d-flex justify-content-between align-items-center">
                  <p className="fs-6 mb-0 text-muted">Weight</p>
                  <p className="fs-6 mb-0 text-muted">Brand</p>
                </div>
                <div className="w-100 d-flex justify-content-between align-items-center">
                  <p className="fs-6 mb-0 fw-bold">{product.weight}</p>
                  <p className="fs-6 mb-0 fw-bold">{product.brand}</p>
                </div>
                <br />
                <div className="w-100 d-flex justify-content-between align-items-center">
                  <p className="fs-6 mb-0 text-muted">Stock</p>
                  <p className="fs-6 mb-0 text-muted">Discount</p>
                </div>
                <div className="w-100 d-flex justify-content-between align-items-center">
                  <p className="fs-6 mb-0 fw-bold">{product.stock} units</p>
                  <p className="fs-6 mb-0 fw-bold text-danger">{product.discountPercentage}%</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import Spinner from "react-bootstrap/Spinner";
import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Register() {
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        setTimeout(() => {
            setLoading(false);
        }, 1500);
    }, [])
    const formik = useFormik({
        initialValues: {
            firstName: '',
            lastName: '',
            email: '',
            password: '',
            contact: '',
            picked: '',
        },
        validationSchema: Yup.object({
            firstName: Yup.string()
                .max(15, 'Must be 15 characters or less')
                .required('First name is required'),
            lastName: Yup.string()
                .max(20, 'Must be 20 characters or less')
                .required('Last name is required'),
            email: Yup.string().email('Invalid email address').required('Email is required'),
            password: Yup.string()
                .min(6, 'Must be at least 6 characters')
                .max(20, 'Must be 20 characters or less')
                .required('Password is required'),
            contact: Yup.string()
                .matches(/^[0-9]{10}$/, 'Must be exactly 10 digits')
                .required('Contact number is required'),
            picked: Yup.string().required('Please select your gender'),
        }),
        onSubmit: (values, { resetForm }) => {
            console.log(JSON.stringify(values, null, 2));
            resetForm();
        },
    });

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: "70vh" }}>
                <Spinner animation="border" variant="secondary" />
                <h5 className="ms-3 text-secondary mb-0">Loading To Register details...</h5>
            </div>
        );
    }


    return (
        <section className="min-vh-100 d-flex align-items-center justify-content-center bg-beige py-5">
            <div className="container" style={{ maxWidth: '550px' }}>
                <div className="card shadow-lg border-0 rounded-4 bg-white p-4 p-sm-5">

                    {/* Header */}
                    <div className="text-center mb-4">
                        <h2 className="fw-bold text-dark mb-1">Create an Account</h2>
                        <p className="text-muted small">Join us to start buying and selling products</p>
                    </div>

                    <form onSubmit={formik.handleSubmit} noValidate>

                        {/* Name Fields Row */}
                        <div className="row g-3 mb-3">
                            <div className="col-sm-6">
                                <label htmlFor="firstName" className="form-label small fw-semibold text-secondary">First Name</label>
                                <input
                                    id="firstName"
                                    name="firstName"
                                    type="text"
                                    placeholder="John"
                                    className={`form-control rounded-3 py-2 ${formik.touched.firstName && formik.errors.firstName ? 'is-invalid' : ''}`}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    value={formik.values.firstName}
                                />
                                {formik.touched.firstName && formik.errors.firstName && (
                                    <div className="invalid-feedback">{formik.errors.firstName}</div>
                                )}
                            </div>
                            <div className="col-sm-6">
                                <label htmlFor="lastName" className="form-label small fw-semibold text-secondary">Last Name</label>
                                <input
                                    id="lastName"
                                    name="lastName"
                                    type="text"
                                    placeholder="Doe"
                                    className={`form-control rounded-3 py-2 ${formik.touched.lastName && formik.errors.lastName ? 'is-invalid' : ''}`}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    value={formik.values.lastName}
                                />
                                {formik.touched.lastName && formik.errors.lastName && (
                                    <div className="invalid-feedback">{formik.errors.lastName}</div>
                                )}
                            </div>
                        </div>

                        {/* Email Field */}
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label small fw-semibold text-secondary">Email Address</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="name@example.com"
                                className={`form-control rounded-3 py-2 ${formik.touched.email && formik.errors.email ? 'is-invalid' : ''}`}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                value={formik.values.email}
                            />
                            {formik.touched.email && formik.errors.email && (
                                <div className="invalid-feedback">{formik.errors.email}</div>
                            )}
                        </div>

                        {/* Password Field */}
                        <div className="mb-3">
                            <label htmlFor="password" className="form-label small fw-semibold text-secondary">Password</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                placeholder="••••••••"
                                className={`form-control rounded-3 py-2 ${formik.touched.password && formik.errors.password ? 'is-invalid' : ''}`}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                value={formik.values.password}
                            />
                            {formik.touched.password && formik.errors.password && (
                                <div className="invalid-feedback">{formik.errors.password}</div>
                            )}
                        </div>

                        {/* Contact Field */}
                        <div className="mb-4">
                            <label htmlFor="contact" className="form-label small fw-semibold text-secondary">Contact Number</label>
                            <input
                                id="contact"
                                name="contact"
                                type="tel"
                                placeholder="10-digit mobile number"
                                className={`form-control rounded-3 py-2 ${formik.touched.contact && formik.errors.contact ? 'is-invalid' : ''}`}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                value={formik.values.contact}
                            />
                            {formik.touched.contact && formik.errors.contact && (
                                <div className="invalid-feedback">{formik.errors.contact}</div>
                            )}
                        </div>

                        {/* Gender Radio Options */}
                        <div className="mb-4">
                            <span className="d-block small fw-semibold text-secondary mb-2">Gender</span>
                            <div className="d-flex gap-3">
                                <div className="form-check">
                                    <input
                                        type="radio"
                                        id="male"
                                        name="picked"
                                        value="Male"
                                        className="form-check-input"
                                        checked={formik.values.picked === 'Male'}
                                        onChange={formik.handleChange}
                                    />
                                    <label className="form-check-label text-dark" htmlFor="male">Male</label>
                                </div>
                                <div className="form-check">
                                    <input
                                        type="radio"
                                        id="female"
                                        name="picked"
                                        value="Female"
                                        className="form-check-input"
                                        checked={formik.values.picked === 'Female'}
                                        onChange={formik.handleChange}
                                    />
                                    <label className="form-check-label text-dark" htmlFor="female">Female</label>
                                </div>
                            </div>
                            {formik.touched.picked && formik.errors.picked && (
                                <div className="text-danger small mt-1" style={{ fontSize: '0.875em' }}>{formik.errors.picked}</div>
                            )}
                        </div>

                        {/* Submit Button & Switch Link */}
                        <button type="submit" className="btn btn-primary w-100 rounded-3 py-2 fw-bold shadow-sm mb-3">
                            Create Account
                        </button>

                        <div className="text-center mt-3">
                            <p className="text-muted small mb-0">
                                Already have an account? <Link to="/LoginForm" className="text-primary text-decoration-none fw-semibold">Login Here</Link>
                            </p>
                        </div>

                    </form>
                </div>
            </div>
        </section>
    );
}
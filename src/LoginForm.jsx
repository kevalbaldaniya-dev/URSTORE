import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';

export default function LoginForm() {

    const formik = useFormik({
        initialValues: {
            email: '',
            password: '',
            rememberMe: false,
        },
        validationSchema: Yup.object({
            email: Yup.string()
                .email('Invalid email address')
                .required('Email is required'),
            password: Yup.string()
                .required('Password is required'),
        }),
        onSubmit: (values, { resetForm }) => {
            console.log("Logging in with:", JSON.stringify(values, null, 2));
            // Add your authentication API call here
            resetForm();
        },
    });

    return (
        <section className="min-vh-100 d-flex align-items-center justify-content-center bg-beige py-5">
            <div className="container" style={{ maxWidth: '450px' }}>
                <div className="card shadow-lg border-0 rounded-4 bg-white p-4 p-sm-5">
                    
                    {/* Header */}
                    <div className="text-center mb-4">
                        <h2 className="fw-bold text-dark mb-1">Welcome Back</h2>
                        <p className="text-muted small">Log in to manage your marketplace items</p>
                    </div>

                    <form onSubmit={formik.handleSubmit} noValidate>
                        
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
                            <div className="d-flex justify-content-between align-items-center mb-1">
                                <label htmlFor="password" className="form-label small fw-semibold text-secondary mb-0">Password</label>
                                <a href="/forgot-password" className="text-primary text-decoration-none small fw-semibold">Forgot password?</a>
                            </div>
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

                        {/* Remember Me Checkbox */}
                        <div className="mb-4 form-check">
                            <input
                                type="checkbox"
                                className="form-check-input"
                                id="rememberMe"
                                name="rememberMe"
                                onChange={formik.handleChange}
                                checked={formik.values.rememberMe}
                            />
                            <label className="form-check-label text-secondary small" htmlFor="rememberMe">
                                Remember me on this device
                            </label>
                        </div>

                        {/* Submit Button */}
                        <button type="submit" className="btn btn-primary w-100 rounded-3 py-2 fw-bold shadow-sm mb-3">
                            Sign In
                        </button>
                        
                        {/* Switch to Register */}
                        <div className="text-center mt-3">
                            <p className="text-muted small mb-0">
                                New to the platform? <a href="/register" className="text-primary text-decoration-none fw-semibold">Create an Account</a>
                            </p>
                        </div>

                    </form>
                </div>
            </div>
        </section>
    );
}
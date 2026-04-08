import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa'

export default function Footer() {
    return (
        <footer className="bg-dark text-white pt-5 pb-3">
            <div className="container">

                <div className="row">

                    {/* 🏪 About */}
                    <div className="col-md-4 mb-4">
                        <h5 className="fw-bold">ShopEase</h5>
                        <p>
                            Your trusted online store for quality products at the best prices.
                        </p>
                    </div>

                    {/* 🔗 Quick Links */}
                    <div className="col-md-2 mb-4">
                        <h6 className="fw-bold">Quick Links</h6>
                        <ul className="list-unstyled">
                            <li><a href="#" className="text-white text-decoration-none">Home</a></li>
                            <li><a href="#" className="text-white text-decoration-none">Shop</a></li>
                            <li><a href="#" className="text-white text-decoration-none">Categories</a></li>
                            <li><a href="#" className="text-white text-decoration-none">Contact</a></li>
                        </ul>
                    </div>

                    {/* 📞 Contact */}
                    <div className="col-md-3 mb-4">
                        <h6 className="fw-bold">Contact</h6>
                        <p>Email: support@shopease.com</p>
                        <p>Phone: +91 98765 43210</p>
                        <p>Location: India</p>
                    </div>

                    {/* 🌐 Social */}
                    <div className="col-md-3 mb-4">
                        <h6 className="fw-bold">Follow Us</h6>
                        <div className="d-flex gap-3">
                            <a href="#" className="text-white">
                                <FaFacebook size={20} />
                            </a>
                            <a href="#" className="text-white">
                                <FaInstagram size={20} />
                            </a>
                            <a href="#" className="text-white">
                                <FaTwitter size={20} />
                            </a>
                        </div>
                    </div>

                </div>

                {/* 🔽 Bottom */}
                <hr className="border-light" />

                <div className="text-center">
                    <p className="mb-0">
                        © 2026 ShopEase. All rights reserved.
                    </p>
                </div>

            </div>
        </footer>
    )
}

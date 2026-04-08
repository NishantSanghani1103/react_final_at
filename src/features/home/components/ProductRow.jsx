import React from 'react'

export default function ProductRow({ value }) {
    const { id, title, thumbnail,price } = value
    return (
        <div className="col-md-3 mb-4">
            <div className="card shadow-sm">
                <img
                    src={thumbnail}
                    className="card-img-top"
                    alt="product"
                />
                <div className="card-body text-center">
                    <h5 className="card-title">{title}</h5>
                    <p className="text-muted">$ {price}</p>
                    <button className="btn btn-outline-primary btn-sm">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    )
}

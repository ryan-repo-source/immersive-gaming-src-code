import React from 'react'

function Skeleton() {
    return (
        <div className="col-lg-4 col-md-4">
            <div className="skeleton-card">
                <div className="skeleton-image"></div>
                <div className="skeleton-title"></div>
                <div className="skeleton-text"></div>
                <div className="skeleton-button"></div>
            </div>
        </div>
    )
}

export default Skeleton

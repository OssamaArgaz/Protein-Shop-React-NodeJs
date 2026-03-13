function ProductActive(){
    return(
        <>
            <div className="product-active row mb-4">
                <div className="product-active-img col-3 d-flex justify-content-center align-items-center">
                    <img src="./assets/img/R.png" className="" alt="" />
                </div>
                <div className="col-9 h-100">
                    <h6 className="product-active-title">Creatine</h6>
                    <p className="product-active-subtitle">creatine monohydrate 300g Scitec Nutrition</p>
                    <div className="product-active-info">
                        <p className="product-active-price">$ <span>99.00</span> <s className="ms-1">$ <span className="product-active-old-price">199.00</span></s></p>
                        <div className="d-flex">
                            <div className="product-active-pourcentage me-2 mt-2">
                                <span>25%</span>
                            </div>
                            <div className="product-active-flavour me-2 mt-2 d-flex justify-content-center align-items-center">
                                <span>Unflavored</span>
                            </div>
                            <div className="product-active-masse me-2 mt-2 d-flex justify-content-center align-items-center">
                                <span>300g</span>
                            </div>
                        </div>
                    </div>
                    <div className="product-active-button w-100 mt-2 d-flex">
                        <button className="add-product-active-count">
                            <i className="icofont-minus-circle"></i>
                            <span className="mx-4">1</span>
                            <i className="icofont-plus-circle"></i>
                        </button>
                        <button className="delete-product-active ms-2"><i className="icofont-ui-delete"></i></button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ProductActive
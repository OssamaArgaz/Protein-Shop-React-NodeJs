function NavbarResponsive(){
    return(
        <>
            <div className="hero-navbar-responsive hero-navbar pt-4 d-lg-none d-flex justify-content-between align-items-center">
                <button className="btn" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasExample" aria-controls="offcanvasExample">
                        <img src="./assets/img/menu.png" width="30px" height="30px" alt="" />
                </button>
                <div className="hero-logo-responsive">
                    <a href="#"><span>FITNESS</span></a>
                </div>
                <div className="hero-navbar-right-responsive d-flex justify-content-center align-items-center">
                    <div className="cart-shop-img position-relative">
                        <span className="position-absolute">0</span>
                        <a href="#" data-bs-toggle="offcanvas" data-bs-target="#shoopingCarteOffcanvas" aria-controls="shoopingCarteOffcanvas"><img className="cart-market" src="./assets/img/4781813_bag_buy_cart_market_shop_icon.svg" alt="" /></a>
                    </div>
                </div>
            </div>
        </>
    )
}

export default NavbarResponsive
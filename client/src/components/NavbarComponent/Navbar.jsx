function Navbar(){
    return(
        <>
            <div className="hero-navbar w-100 pt-4 d-lg-flex justify-content-lg-between align-items-lg-center d-none">
                <div className="hero-logo">
                    <a href="#"><span>FITNESS</span></a>
                </div>
                <nav className="navbar d-flex align-items-center">
                    <ul className="navbar-list w-100 px-5 mt-3 d-flex justify-content-between align-items-center">
                        <li className="">
                            <a className="" href="#">Home</a>
                        </li>
                        <li className="">
                            <a className="" href="shop.html">Shop</a>
                        </li>
                        <li className="">
                            <a className="" href="blog.html">Blog</a>
                        </li>
                        <li className="">
                            <a className="" href="contact.html">Contact</a>
                        </li>
                    </ul>
                </nav>
                <div className="hero-navbar-right d-flex justify-content-center align-items-center">
                    <div className="input-search me-4 position-relative">
                        <input className="" type="text" placeholder="Search Product" />
                        <i className="icofont-search"></i>
                    </div>
                    <a href="login.html"><i className="icofont-user me-4"></i></a>
                    <div className="favoris-icon position-relative">
                        <span className="position-absolute">0</span>
                        <a href="#"><i className="icofont-ui-love me-4"></i></a>
                    </div>
                    <div className="cart-shop-img me-4 position-relative">
                        <span className="position-absolute">0</span>
                        <a href="#" data-bs-toggle="offcanvas" data-bs-target="#shoopingCarteOffcanvas" aria-controls="shoopingCarteOffcanvas"><img className="cart-market" src="./assets/img/4781813_bag_buy_cart_market_shop_icon.svg" alt="" /></a>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Navbar
import style from './Navbar.module.css'
import cartMarket from '../../assets/img/4781813_bag_buy_cart_market_shop_icon.svg'

function Navbar(){
    return(
        <>
            <div className={`w-100 pt-4 d-lg-flex justify-content-lg-between align-items-lg-center d-none ${style.heroNavbar}`}>
                <div className={`${style.heroLogo}`}>
                    <a href="#"><span>FITNESS</span></a>
                </div>
                <nav className={`d-flex align-items-center ${style.navbar}`}>
                    <ul className={`w-100 px-5 mt-3 d-flex justify-content-between align-items-center ${style.navbarList}`}>
                        <li className={``}>
                            <a className={``} href="#">Home</a>
                        </li>
                        <li className={``}>
                            <a className={``} href="shop.html">Shop</a>
                        </li>
                        <li className={``}>
                            <a className={``} href="blog.html">Blog</a>
                        </li>
                        <li className={``}>
                            <a className={``} href="contact.html">Contact</a>
                        </li>
                    </ul>
                </nav>
                <div className={`d-flex justify-content-center align-items-center ${style.heroNavbarRight}`}>
                    <div className={`me-4 position-relative ${style.inputSearch}`}>
                        <input className={``} type="text" placeholder="Search Product" />
                        <i className={`icofont-search`}></i>
                    </div>
                    <a href="login.html"><i className={`icofont-user me-4`}></i></a>
                    <div className={`position-relative ${style.favorisIcon}`}>
                        <span className={`position-absolute`}>0</span>
                        <a href="#"><i className={`icofont-ui-love me-4`}></i></a>
                    </div>
                    <div className={`me-4 position-relative ${style.cartShopImg}`}>
                        <span className={`position-absolute`}>0</span>
                        <a className={``} href="#" data-bs-toggle="offcanvas" data-bs-target="#shoopingCarteOffcanvas" aria-controls="shoopingCarteOffcanvas">
                            <img className={`${style.cartMarket}`} src={cartMarket} alt="" />
                        </a>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Navbar
import style from './NavbarResponsive.module.css'
import cartMarket from '../../assets/img/4781813_bag_buy_cart_market_shop_icon.svg'
import menu from '../../assets/img/menu.png'

function NavbarResponsive(){
    return(
        <>
            <div className={`${style.heroNavbarResponsive} ${style.heroNavbar} pt-4 d-lg-none d-flex justify-content-between align-items-center`}>
                <button className="btn" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasExample" aria-controls="offcanvasExample">
                        <img src={menu} width="30px" height="30px" alt="" />
                </button>
                <div className={`${style.heroLogoResponsive}`}>
                    <a href="#"><span>FITNESS</span></a>
                </div>
                <div className={`${style.heroNavbarRightResponsive} d-flex justify-content-center align-items-center`}>
                    <div className={`${style.cartShopImg} position-relative`}>
                        <span className="position-absolute">0</span>
                        <a href="#" data-bs-toggle="offcanvas" data-bs-target="#shoopingCarteOffcanvas" aria-controls="shoopingCarteOffcanvas">
                            <img className={`${style.cartMarket}`} src={cartMarket} alt="" />
                        </a>
                    </div>
                </div>
            </div>
        </>
    )
}

export default NavbarResponsive
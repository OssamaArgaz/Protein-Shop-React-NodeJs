import style from './OffcanvasNavbar.module.css'

function OffcanvasNavbar(){
    return(
        <>
            <div className={`offcanvas offcanvas-start py-4`} tabindex="-1" id="offcanvasExample" aria-labelledby="offcanvasExampleLabel">
                <div className={`offcanvas-header`}>
                    <button type="button" className={`btn-close ${style.btnClose}`} data-bs-dismiss="offcanvas" aria-label="Close"></button>
                </div>
                <div className={`text-center ${style.heroLogoResponsive}`}>
                    <a href="#"><span>FITNESS</span></a>
                </div>
                <div className={`${style.offcanvasSearch} w-100 pt-4 d-flex justify-content-center`}>
                    <div className={`${style.offcanvasInputSearch} position-relative`}>
                        <input className={`w-100`} type="text" placeholder="Search Product" />
                        <i className={`icofont-search`}></i>
                    </div>
                </div>
                <nav className={`${style.heroNavbarResponsive} ${style.offcanvasNavbar}`}>
                    <ul className={`${style.navbarList} mt-3 d-flex flex-column`}>
                        <li className={`mt-4`}>
                            <a className="mt-4" href="#">Home</a>
                        </li>
                        <li className={`mt-4`}>
                            <a className="mt-4" href="shop.html">Shop</a>
                        </li>
                        <li className={`mt-4`}>
                            <a className="mt-4" href="blog.html">Blog</a>
                        </li>
                        <li className={`mt-4`}>
                            <a className={`mt-4`} href="contact.html">Contact</a>
                        </li>
                    </ul>
                </nav>
            </div>
        </>
    )
}

export default OffcanvasNavbar
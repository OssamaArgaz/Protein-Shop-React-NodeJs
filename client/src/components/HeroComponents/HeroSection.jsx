import Navbar from "./Navbar"
import NavbarResponsive from "./NavbarResponsive"
import OffcanvasNavbar from "./OffcanvasNavbar"
function HeroSection(){
    return(
        <>
            <section className="section hero w-100">
                    {/* default navbar START */}
                        <Navbar></Navbar>
                    {/*  default navbar END  */}

                    {/* navbar for responsive START */}
                        <NavbarResponsive></NavbarResponsive>
                    {/*  navbar for responsive END  */}


                    {/*  offcanvas navbar for responsive START  */}
                        <OffcanvasNavbar></OffcanvasNavbar>
                    {/* offcanvas navbar for responsive END */}


                    {/*  shooping carte offcanvas START  */}
                <div className="offcanvas offcanvas-end shooping-carte-offcanvas pt-2" tabindex="-1" id="shoopingCarteOffcanvas" aria-labelledby="shoopingCarteOffcanvas">
                    <div className="offcanvas-header">
                        <h6 className="offcanvas-title" id="shoopingCarteOffcanvas">shopping cart</h6>
                        <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                    </div>
                    <hr className="w-100 m-auto" />
                    <div className="offcanvas-body">
                        <div className="carte-empty d-none w-100 h-100 d-flex flex-column justify-content-center align-items-center">
                            <img src="./assets/img/4781813_bag_buy_cart_market_shop_icon.svg" alt="" />
                            <p>Votre carte est vide.</p>
                            <button>Commencer les achats</button>
                        </div>
                        <div className="carte-active">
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

                            <hr/>

                            <div className="product-active row mb-4">
                                <div className="product-active-img col-3 d-flex justify-content-center align-items-center">
                                    <img src="./assets/img/01920257927516ec5b90b2c064f0f4f1.png" className="" alt="" />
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
                            <hr />
                            <div className="product-active row mb-4">
                                <div className="product-active-img col-3 d-flex justify-content-center align-items-center">
                                    <img src="./assets/img/scitec_creatine_monohydrate_300g.png" className="" alt="" />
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
                        </div>
                    </div>

                    <div className="offcanvas-footer shooping-carte-offcanvas-footer py-4 px-2">
                        <div className="offerte">
                            <div className="text-center">
                                <h6 className="offerte-title cadeau-offerte">Il vous rest <span>14</span> $ pour le cadeau offerte</h6>
                                <h6 className="offerte-title livraison-offerte d-none">Il vous rest <span>14</span> $ pour la livraison offerte</h6>
                            </div>
                            <div className="offerte-range-container position-relative mt-4">
                                <div className="offerte-range position-relative overflow-hidden">
                                    <div className="offerte-range-active position-absolute top-0 start-0 h-100"></div>
                                    <span className="point cadeau-point position-absolute top-0"></span>
                                    <span className="point livraison-point position-absolute top-0"></span>
                                </div>
                                <span className="shooping-carte-tooltipe cadeau-tooltipe position-absolute"><img src="./assets/img/gift_2349798.png" alt="" /></span>
                                <span className="shooping-carte-tooltipe livraison-tooltipe position-absolute"><img src="./assets/img/shipping-fast-solid-svgrepo-com.svg" alt="" /></span>
                            </div>
                        </div>
                        <div className="commande-price mt-4 px-2 d-flex justify-content-between align-items-center">
                            <h6 className="pt-2">Total Commande :</h6>
                            <p><span className="total-price">18</span>$</p>
                        </div>
                        <button className="mt-2">Finaliser Ma commande</button>
                    </div>
                </div>
                    {/* shooping carte offcanvas END */}


                    {/* HERO IMG START */}
                <div className="hero-img mt-5 position-relative">
                    <div className="lyr w-100 h-100 position-absolute"></div>
                    <div className="hero-img-desc ps-sm-5 position-relative d-sm-block d-flex flex-column justify-content-center align-items-center">
                        <h1>Your <span>Best Body</span> <br></br> Starts Here <br></br> One Scoop at a Time</h1>
                        <p>Get started with our beginner bundle !</p>
                        <a className="btn hero-img-btn mt-lg-4 mt-2" href="shop.html">Shop Now</a>
                    </div>
                </div>
                    {/* HERO IMG START */}
            </section>
        </>
    )
}

export default HeroSection
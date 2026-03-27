import style from './Home.module.css'
import Header from '../../components/HeaderComponent/Header'
import Navbar from '../../components/NavbarComponent/Navbar'
import NavbarResponsive from '../../components/NavbarResponsiveComponent/NavbarResponsive'
import OffcanvasNavbar from '../../components/OffcanvasNavbarComponent/OffcanvasNavbar'
import ShoopingCarteOffcanvas from '../../components/shoopingCarteComponent/ShoopingCarteOffcanvas'


import R from '../../assets/img/R.png'
import preWorkout from '../../assets/img/pre-workout.png'
import Multivitamin from '../../assets/img/images_vitaminok_multivit_for_men_multivitamin_formen_60tbl_250ml_1_.png'
import bcaa from '../../assets/img/31700_premium_bcaa_instant_500g_sunnyorange.png'
import Creatine from '../../assets/img/scitec_creatine_monohydrate_300g.png'


function Home(){
    return(
        <>            
            <main class="w-100">
                <article class="w-100">
                    <section className={`${style.hero} section w-100`}>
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
                                <ShoopingCarteOffcanvas></ShoopingCarteOffcanvas>
                            {/* shooping carte offcanvas END */}


                            {/* HERO IMG START */}
                        <div className={`${style.heroImg} mt-5 position-relative`}>
                            <div className={`${style.lyr} w-100 h-100 position-absolute`}></div>
                            <div className={`${style.heroImgDesc} ps-sm-5 position-relative d-sm-block d-flex flex-column justify-content-center align-items-center`}>
                                <h1>Your <span>Best Body</span> <br></br> Starts Here <br></br> One Scoop at a Time</h1>
                                <p>Get started with our beginner bundle !</p>
                                <a className={`${style.heroImgBtn} btn mt-lg-4 mt-2`} href="shop.html">Shop Now</a>
                            </div>
                        </div>
                            {/* HERO IMG END */}
                    </section>

                    <section className={`${style.shopBy} section`}>
                        <div className={`${style.shopByGoals} py-5`}>
                            <h2 className={`${style.sectionTitle} ${style.shopByGoalsTitle} text-center`}>Shop by <span>Goals</span></h2>
                            <div className={`${style.shopByGoalsCards} ps-lg-5 ps-4 row align-items-center justify-content-center text-center`}>
                                
                                <div className={`${style.shopByGoalsCard} ${style.shopByGoalsCardCard1} col-12 col-lg-3 mt-lg-4 me-lg-5 col-sm-5 mt-4 me-4 position-relative d-flex flex-column justify-content-center align-items-center`}>
                                    <div className={`${style.lyr} w-100 h-100 position-absolute`}></div>
                                    <div className={`${style.shopByGoalsCardContent} position-relative`}>
                                        <div className={`${style.shopByGoalsCardTitle}`}>
                                            <h2 className={`text-center`}>build muscle</h2>
                                            <span>Get powerful.</span>
                                        </div>
                                        <a className={`${style.shopByGoalsCardBtn} btn mt-lg-4 mt-5`} href="shop.html">Shop Now</a>
                                    </div>
                                </div>
                                
                                <div className={`${style.shopByGoalsCard} ${style.shopByGoalsCardCard2} col-12 col-lg-3 mt-lg-4 me-lg-5 col-sm-5 mt-4 me-4 position-relative d-flex flex-column justify-content-center align-items-center`}>
                                    <div className={`${style.lyr} w-100 h-100 position-absolute`}></div>
                                    <div className={`${style.shopByGoalsCardContent} position-relative`}>
                                        <div className={`${style.shopByGoalsCardTitle}`}>
                                            <h2 className={`text-center`}>build muscle</h2>
                                            <span>Get powerful.</span>
                                        </div>
                                        <a className={`${style.shopByGoalsCardBtn} btn mt-lg-4 mt-5`} href="shop.html">Shop Now</a>
                                    </div>
                                </div>

                                <div className={`${style.shopByGoalsCard} ${style.shopByGoalsCardCard3} col-12 col-lg-3 mt-lg-4 me-lg-5 col-sm-5 mt-4 me-4 position-relative d-flex flex-column justify-content-center align-items-center`}>
                                    <div className={`${style.lyr} w-100 h-100 position-absolute`}></div>
                                    <div className={`${style.shopByGoalsCardContent} position-relative`}>
                                        <div className={`${style.shopByGoalsCardTitle}`}>
                                            <h2 className={`text-center`}>build muscle</h2>
                                            <span>Get powerful.</span>
                                        </div>
                                        <a className={`${style.shopByGoalsCardBtn} btn mt-lg-4 mt-5`} href="shop.html">Shop Now</a>
                                    </div>
                                </div>

                                <div className={`${style.shopByGoalsCard} ${style.shopByGoalsCardCard4} col-12 col-lg-3 mt-lg-4 me-lg-5 col-sm-5 mt-4 me-4 position-relative d-flex flex-column justify-content-center align-items-center`}>
                                    <div className={`${style.lyr} w-100 h-100 position-absolute`}></div>
                                    <div className={`${style.shopByGoalsCardContent} position-relative`}>
                                        <div className={`${style.shopByGoalsCardTitle}`}>
                                            <h2 className={`text-center`}>build muscle</h2>
                                            <span>Get powerful.</span>
                                        </div>
                                        <a className={`${style.shopByGoalsCardBtn} btn mt-lg-4 mt-5`} href="shop.html">Shop Now</a>
                                    </div>
                                </div>

                                <div className={`${style.shopByGoalsCard} ${style.shopByGoalsCardCard5} col-12 col-lg-3 mt-lg-4 me-lg-5 col-sm-5 mt-4 me-4 position-relative d-flex flex-column justify-content-center align-items-center`}>
                                    <div className={`${style.lyr} w-100 h-100 position-absolute`}></div>
                                    <div className={`${style.shopByGoalsCardContent} position-relative`}>
                                        <div className={`${style.shopByGoalsCardTitle}`}>
                                            <h2 className={`text-center`}>build muscle</h2>
                                            <span>Get powerful.</span>
                                        </div>
                                        <a className={`${style.shopByGoalsCardBtn} btn mt-lg-4 mt-5`} href="shop.html">Shop Now</a>
                                    </div>
                                </div>

                                <div className={`${style.shopByGoalsCard} ${style.shopByGoalsCardCard6} col-12 col-lg-3 mt-lg-4 me-lg-5 col-sm-5 mt-4 me-4 position-relative d-flex flex-column justify-content-center align-items-center`}>
                                    <div className={`${style.lyr} w-100 h-100 position-absolute`}></div>
                                    <div className={`${style.shopByGoalsCardContent} position-relative`}>
                                        <div className={`${style.shopByGoalsCardTitle}`}>
                                            <h2 className={`text-center`}>build muscle</h2>
                                            <span>Get powerful.</span>
                                        </div>
                                        <a className={`${style.shopByGoalsCardBtn} btn mt-lg-4 mt-5`} href="shop.html">Shop Now</a>
                                    </div>
                                </div>

                            </div>
                        </div>
                        <div className={`${style.shopByCategory} pb-4`}>
                            <h2 className={`${style.sectionTitle} text-center`}>Shop by <span>category</span></h2>
                            <div className={`${style.shopByCategoryCards} owl-carousel owl-theme mt-5`}>
                                
                                <div className={`${style.shopByCategoryCard} item w-100 p-4 d-flex flex-column justify-content-center align-items-center`}>
                                    <div className={`d-flex flex-column justify-content-center align-items-center`}>
                                        <h4 className={`${style.shopByCategoryCardTitle} text-center mb-4`}>Protein Powder</h4>
                                        <img src={R} alt="" />
                                        <a className={`${style.shopByCategoryCardBtn} btn mt-4`} href="shop.html">Shop Now</a>
                                    </div>
                                </div>

                                <div className={`${style.shopByCategoryCard} item w-100 p-4 d-flex flex-column justify-content-center align-items-center`}>
                                    <div className={`d-flex flex-column justify-content-center align-items-center`}>
                                        <h4 className={`${style.shopByCategoryCardTitle} text-center mb-4`}>Pre-workout</h4>
                                        <img src={preWorkout} alt="" />
                                        <a className={`${style.shopByCategoryCardBtn} btn mt-4`} href="shop.html">Shop Now</a>
                                    </div>
                                </div>

                                <div className={`${style.shopByCategoryCard} item w-100 p-4 d-flex flex-column justify-content-center align-items-center`}>
                                    <div className={`d-flex flex-column justify-content-center align-items-center`}>
                                        <h4 className={`${style.shopByCategoryCardTitle} text-center mb-4`}>Multivitamin</h4>
                                        <img src={Multivitamin} alt="" />
                                        <a className={`${style.shopByCategoryCardBtn} btn mt-4`} href="shop.html">Shop Now</a>
                                    </div>
                                </div>

                                <div className={`${style.shopByCategoryCard} item w-100 p-4 d-flex flex-column justify-content-center align-items-center`}>
                                    <div className={`d-flex flex-column justify-content-center align-items-center`}>
                                        <h4 className={`${style.shopByCategoryCardTitle} text-center mb-4`}>Amino Acids</h4>
                                        <img src={bcaa} alt="" />
                                        <a className={`${style.shopByCategoryCardBtn} btn mt-4`} href="shop.html">Shop Now</a>
                                    </div>
                                </div>

                                <div className={`${style.shopByCategoryCard} item w-100 p-4 d-flex flex-column justify-content-center align-items-center`}>
                                    <div className={`d-flex flex-column justify-content-center align-items-center`}>
                                        <h4 className={`${style.shopByCategoryCardTitle} text-center mb-4`}>Creatine</h4>
                                        <img src={Creatine} alt="" />
                                        <a className={`${style.shopByCategoryCardBtn} btn mt-4`} href="shop.html">Shop Now</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </article>
            </main>
        </>
    )
}

export default Home
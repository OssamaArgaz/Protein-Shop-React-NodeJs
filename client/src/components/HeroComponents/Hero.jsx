import style from './Hero.module.css'

import Navbar from "../NavbarComponent/Navbar"
import NavbarResponsive from "../NavbarResponsiveComponent/NavbarResponsive"
import OffcanvasNavbar from "../OffcanvasNavbarComponent/OffcanvasNavbar"
import ShoopingCarteOffcanvas from '../shoopingCarteComponent/ShoopingCarteOffcanvas'
function HeroSection(){
    return(
        <>
            <section className={`w-100 ${style.section} ${style.hero}`}>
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
                <div className={`mt-5 position-relative ${style.heroImg}`}>
                    <div className={`w-100 h-100 position-absolute ${style.lyr}`}></div>
                    <div className={`ps-sm-5 position-relative d-sm-block d-flex flex-column justify-content-center align-items-center ${style.heroImgDesc}`}>
                        <h1>Your <span>Best Body</span> <br></br> Starts Here <br></br> One Scoop at a Time</h1>
                        <p>Get started with our beginner bundle !</p>
                        <a className={`btn mt-lg-4 mt-2 ${style.heroImgBtn}`} href="shop.html">Shop Now</a>
                    </div>
                </div>
                    {/* HERO IMG END */}
            </section>
        </>
    )
}

export default HeroSection
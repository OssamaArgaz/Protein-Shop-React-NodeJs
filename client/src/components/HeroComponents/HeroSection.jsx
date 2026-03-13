import Navbar from "../NavbarComponent/Navbar"
import NavbarResponsive from "../NavbarResponsiveComponent/NavbarResponsive"
import OffcanvasNavbar from "../OffcanvasNavbarComponent/OffcanvasNavbar"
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
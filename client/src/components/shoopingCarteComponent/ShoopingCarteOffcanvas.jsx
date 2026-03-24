import ProductActive from './ProductActiveComponent/ProductActive'
import style from './ShoopingCarteOffcanvas.module.css'
import carteMarket from '../../assets/img/4781813_bag_buy_cart_market_shop_icon.svg'
import gift from '../../assets/img/gift_2349798.png'
import Shiping from '../../assets/img/shipping-fast-solid-svgrepo-com.svg'


function ShoopingCarteOffcanvas(){
    return(
        <>
            <div className={`${style.shoopingCarteOffcanvas} offcanvas offcanvas-end pt-2`} tabindex="-1" id="shoopingCarteOffcanvas" aria-labelledby="shoopingCarteOffcanvas">
                <div className={`offcanvas-header`}>
                    <h6 className={`${style.offcanvasTitle}`} id="shoopingCarteOffcanvas">shopping cart</h6>
                    <button type="button" className={`btn-close ${style.btnClose}`} data-bs-dismiss="offcanvas" aria-label="Close"></button>
                </div>
                <hr className={`w-100 m-auto`} />
                <div className={`offcanvas-body`}>
                    <div className={`${style.carteEmpty} d-none w-100 h-100 d-flex flex-column justify-content-center align-items-center`}>
                        <img src={carteMarket} alt="" />
                        <p>Votre carte est vide.</p>
                        <button>Commencer les achats</button>
                    </div>
                    <div className={`${style.carteActive}`}>
                        <ProductActive></ProductActive>
                        <hr />
                        <ProductActive></ProductActive>
                        <hr />
                        <ProductActive></ProductActive>
                    </div>
                </div>
                <div className={`${style.offcanvasFooter} ${style.shoopingCarteOffcanvasFooter} offcanvas-footer py-4 px-2`}>
                    <div className={`${style.offerte}`}>
                        <div className={`text-center`}>
                            <h6 className={`${style.offerteTitle} ${style.cadeauOfferte}`}>Il vous rest <span>14</span> $ pour le cadeau offerte</h6>
                            <h6 className={`${style.offerteTitle} ${style.livraisonOfferte} d-none`}>Il vous rest <span>14</span> $ pour la livraison offerte</h6>
                        </div>
                        <div className={`${style.offerteRangeContainer} position-relative mt-4`}>
                            <div className={`${style.offerteRange} position-relative overflow-hidden`}>
                                <div className={`${style.offerteRangeActive} position-absolute top-0 start-0 h-100`}></div>
                                <span className={`${style.point} ${style.cadeauPoint} position-absolute top-0`}></span>
                                <span className={`${style.point} ${style.livraisonPoint} position-absolute top-0`}></span>
                            </div>
                            <span className={`${style.shoopingCarteTooltipe} ${style.cadeauTooltipe} position-absolute`}><img src={gift} alt="" /></span>
                            <span className={`${style.shoopingCarteTooltipe} ${style.livraisonTooltipe} position-absolute`}><img src={Shiping} alt="" /></span>
                        </div>
                    </div>
                    <div className={`${style.commandePrice} mt-4 px-2 d-flex justify-content-between align-items-center`}>
                        <h6 className={`pt-2`}>Total Commande :</h6>
                        <p><span className={`${style.totalPrice}`}>18</span>$</p>
                    </div>
                    <button className={`mt-2`}>Finaliser Ma commande</button>
                </div>
            </div>
        </>
    )
}

export default ShoopingCarteOffcanvas
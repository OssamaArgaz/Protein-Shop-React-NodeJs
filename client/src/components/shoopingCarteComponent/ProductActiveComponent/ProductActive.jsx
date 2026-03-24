import style from './ProductActive.module.css'
import R from '../../../assets/img/R.png'


function ProductActive(){
    return(
        <>
            <div className={`${style.productActive} row mb-4`}>
                <div className={`${style.productActiveImg} col-3 d-flex justify-content-center align-items-center`}>
                    <img src={R} className={``} alt="" />
                </div>
                <div className={`col-9 h-100`}>
                    <h6 className={`${style.productActiveTitle}`}>Creatine</h6>
                    <p className={`${style.productActiveSubtitle}`}>creatine monohydrate 300g Scitec Nutrition</p>
                    <div className={`${style.productActiveInfo}`}>
                        <p className={`${style.productActivePrice}`}>$ <span>99.00</span> <s className={`ms-1`}>$ <span className={`product-active-old-price`}>199.00</span></s></p>
                        <div className={`d-flex`}>
                            <div className={`${style.productActivePourcentage} me-2 mt-2`}>
                                <span>25%</span>
                            </div>
                            <div className={`${style.productActiveFlavour} me-2 mt-2 d-flex justify-content-center align-items-center`}>
                                <span>Unflavored</span>
                            </div>
                            <div className={`${style.productActiveMasse} me-2 mt-2 d-flex justify-content-center align-items-center`}>
                                <span>300g</span>
                            </div>
                        </div>
                    </div>
                    <div className={`${style.productActiveButton} w-100 mt-2 d-flex`}>
                        <button className={`${style.addProductActiveCount}`}>
                            <i className={`icofont-minus-circle`}></i>
                            <span className={`mx-4`}>1</span>
                            <i className={`icofont-plus-circle`}></i>
                        </button>
                        <button className={`${style.deleteProductActive} ms-2`}><i className={`icofont-ui-delete`}></i></button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ProductActive
import styles from './Header.module.css'

import shippingFastSolid from '../../assets/img/shipping-fast-solid-svgrepo-com.svg'

function Header(){
    return (
        <>
            <header className={`header container-fluid`}>
                <div className={`top-page px-4 d-flex justify-content-center justify-content-md-between align-items-center`}>
                    <div className={`${styles.topLeft} py-2 d-md-block align-items-center d-none`}>
                        <i className={`icofont-phone`}></i>
                        <a href="tel:+212681872061" className={`ms-1`}>+2126 81 87 20 61</a>
                    </div>
                    <div className={`${styles.topCenter} d-flex justify-content-center align-items-center`}>
                        <img src={shippingFastSolid} alt="" />
                        <p className={`ms-3 mt-3`}>FREE SHIPPING MOST ORDERS OVER $99</p>
                    </div>
                    <div className={`${styles.topRight} d-md-block d-none`}>
                        <select className={`me-2 p-1`} name="" id="">
                            <option value="English">English</option>
                            <option value="French">French</option>
                            <option value="Arabe">Arabe</option>
                        </select>
                        <select className={`p-1`} name="" id="">
                            <option value="USD">$USD</option>
                            <option value="EUR">€USD</option>
                            <option value="MAD">MAD</option>
                        </select>
                    </div>
                </div>
            </header>
        </>
    )
}

export default Header
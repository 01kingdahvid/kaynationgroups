import styles from "@/styles/pages/ContactPage.module.css";
import { FaPhoneAlt, FaEnvelope, FaPhone } from "react-icons/fa";

export default function LocationBlock() {
    return (
        <div className={styles.locationWrap}>

            {/* IMAGE SIDE */}
            <div className={styles.imageWrap}>
                <div className={styles.amoeba1}></div>
                <div className={styles.amoeba2}></div>

                <img
                    src="/images/shared/hero-section-bg1.jpg"
                    alt="London Office"
                />
            </div>

            {/* CONTENT SIDE */}
            <div className={styles.locationContent}>
                <h1>
                    Kaynation Edu Services - Headquarters
                    <span className={styles.wave}></span>
                </h1>

                <p>
                    4 New Ilawe Road,
                    <br />
                    Igbara-Odo, Ekiti State,
                    <br />
                    Nigeria
                </p>

                <ul>
                    <li>
                        <FaPhoneAlt /> +234 8148296255
                    </li>
                    <li>
                        <FaPhone /> +234 8148296255
                    </li>
                    <li>
                        <FaEnvelope /> info@kaynationseducationalserviceslimited.com
                    </li>
                </ul>

                {/* MAP */}
                <div className={styles.map}>
                    <iframe
                        src="https://www.google.com/maps?q=4+New+Ilawe+Road+Igbara-Odo+Ekiti+State+Nigeria&output=embed"
                        loading="lazy"
                    />
                </div>

            </div>
        </div>
    );
}

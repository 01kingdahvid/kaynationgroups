"use client";

import styles from "./Footer.module.css";
import {
  MailOutlined,
  EnvironmentOutlined,
  FacebookFilled,
  LinkedinFilled,
  InstagramFilled,
  YoutubeFilled,
  MessageFilled,
  WhatsAppOutlined,
  XOutlined,
  NumberOutlined,
  TikTokFilled
} from "@ant-design/icons";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.wave}></div>

      {/* TOP NAV */}
      <nav className={styles.topNav} aria-label="Footer navigation">
        {[
          "Kaynations Edu Services Ltd",
          "Our Offices",
          "Frequently Asked Questions",
          "Home",
          "About Us",
          "Programs",
          "Our Services",
          "Contact Us",

        ].map((item, i) => (
          <a key={i} href="#" className={styles.navLink}>
            {item}
          </a>
        ))}
      </nav>

      <div className={styles.divider}></div>

      {/* MIDDLE */}
      <div className={styles.middle}>

        {/* LEFT ADDRESS */}
        <div className={styles.addressBlock}>
          <EnvironmentOutlined className={styles.iconMedium} aria-hidden />
          <a
            href="https://www.google.com/maps/search/?api=1&query=4+New+Ilawe+Road+Igbara-Odo+Ekiti+State+Nigeria"
            className={styles.addressRow}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "none", color: "inherit", display: "block" }}
          >
            <div>
              <p>
                4 New Ilawe Road,
                <br />
                Igbara-Odo, Ekiti State,
                <br />
                Nigeria.
              </p>

              <span className={styles.visitLink}>Visit Us</span>
            </div>
          </a>
        </div>

        {/* RIGHT CONTACT */}
        <div className={styles.contactBlock}>
          <a
            href="mailto:info@kaynationseducationalserviceslimited.com"
            className={styles.emailRow}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <MailOutlined className={styles.iconMedium} />
            <div>
              <p className={styles.email}>
                info@kaynationseducationalserviceslimited.com
              </p>
              <span style={{ color: "#bbbabe" }}>Email Us</span>
            </div>
          </a>

          <div className={styles.dividerSmall}></div>

          <div className={styles.emailRow}>
            <NumberOutlined className={styles.iconMedium} />

            <div>
              <div className={styles.socialRow}>
                <a href="https://www.facebook.com/share/1FTv3Jh3PK/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <FacebookFilled />
                </a>
                <a href="https://www.instagram.com/kaynations_edu" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <InstagramFilled />
                </a>
                <a href="https://twitter.com/kaynations_edu" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)">
                  <XOutlined />
                </a>
                <a href="https://wa.me/+2348148296255" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                  <WhatsAppOutlined />
                </a>
                <a href="https://www.tiktok.com/@kaynations_edu?_r=1&_t=ZN-94uXcAdLoJi" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                  <TikTokFilled />
                </a>
              </div>
              <div>
                <p className={styles.connectText}>Connect with us</p>
              </div>
            </div>
          </div>

          {/* <div className={styles.socialBlock}>
            <div className={styles.hash}>#</div>
            <p className={styles.connectText}>Connect with us</p>

            <div className={styles.socialRow}>
              <FacebookFilled aria-label="Facebook" />
              <LinkedinFilled aria-label="LinkedIn" />
              <WhatsAppOutlined aria-label="WhatsApp" />
              <XOutlined aria-label="LinkedIn" />
              <InstagramFilled aria-label="Instagram" />
              <YoutubeFilled aria-label="YouTube" />
            </div>
          </div> */}
        </div>
      </div>

      <div className={styles.divider}></div>

      {/* BOTTOM */}
      <div className={styles.bottom}>
        <p>Copyright 2026 © Kaynation Groups. All Rights Reserved</p>
        <p>
          Website developed by{" "}
          <a href="https://www.kdtechng.com" className={styles.brand} target="_blank" rel="noopener noreferrer">King Devid Tech Solution</a>
        </p>
      </div>
    </footer>
  );
}

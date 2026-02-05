import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.scss';

import logo from '../../assets/logo.png'; 
import instaIcon from '../../assets/instagram.png';
import linkedinIcon from '../../assets/linkedin.png';
import whatsIcon from '../../assets/whatsapp.png';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.leftSection}>
         <img src={logo} alt="Logo Connect" className={styles.footerLogo} />
         <p> Connect </p>
      </div>

      <div className={styles.centerSection}>
         <p>Connect
© 2026 Vai na Web & Empower. Todos os direitos reservados. Projeto destinado exclusivamente a fins educativos.</p>
      </div>

      <div className={styles.rightSection}>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <img src={instaIcon} alt="Instagram" className={styles.socialIcon} />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
            <img src={linkedinIcon} alt="LinkedIn" className={styles.socialIcon} />
        </a>
        <a href="https://whatsapp.com" target="_blank" rel="noopener noreferrer">
            <img src={whatsIcon} alt="Whatsapp" className={styles.socialIcon} />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
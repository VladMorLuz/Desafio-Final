import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Header.module.scss';
import logo from '../../assets/logo.png';
import avatarImg from '../../assets/perfil.png'; 

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        
        <div className={styles.logoSection}>
            <Link to="/">
                <img src={logo} alt="Logo Connect" className={styles.logo} />
            </Link>
        </div>
        
        <nav className={styles.navCenter}>
          <ul>
            <li><Link to="/">Início</Link></li>
            <li><Link to="/acoes">Ações</Link></li>
            <li><Link to="/quem-somos">Quem Somos</Link></li>
          </ul>
        </nav>

        <div className={styles.profileSection}>
            <Link to="/perfil" className={styles.avatarLink}>
                <img src={avatarImg} alt="Meu Perfil" className={styles.navAvatar} />
            </Link>
        </div>

      </div>
    </header>
  );
};

export default Header;
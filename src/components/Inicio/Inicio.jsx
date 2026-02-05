import React from 'react';
import styles from './Inicio.module.scss';
import heroImg from '../../assets/hero-bg.png';

const Inicio = () => {
  return (
    <section className={styles.home}>
      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Conectando pessoas,<br/> transformando realidades.</h1>
          <p>A plataforma que une voluntários e projetos sociais para um mundo melhor.</p>
          <button className={styles.ctaButton}>Quero Ajudar</button>
        </div>
        <div className={styles.heroImage}>
          <img src={heroImg} alt="Pessoas felizes ajudando" />
        </div>
      </div>
      
      <div className={styles.stats}>
        <div className={styles.card}>
            <h3>+1000</h3>
            <p>Voluntários</p>
        </div>
        <div className={styles.card}>
            <h3>+50</h3>
            <p>Projetos Ativos</p>
        </div>
      </div>
    </section>
  );
};

export default Inicio;
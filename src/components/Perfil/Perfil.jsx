import React from 'react';
import styles from './Perfil.module.scss';
import avatar from '../../assets/perfil.png';

const Perfil = () => {
  return (
    <div className={styles.pageWrapper}>
      <div className={styles.container}>
        
        <aside className={styles.sidebar}>
          <div className={styles.profileHeader}>
            <div className={styles.avatarContainer}>
              <img src={avatar} alt="Vlad Mor" />
            </div>
            <h2>Vlad Mor</h2>
            <p className={styles.role}>Voluntário Ativo</p>
            <p>Email: kaostadh@gmail.com</p>
            <p>Belo Horizonte, MG</p>
            <p>Membro desde Março de 2025</p>
          </div>
          
          <nav className={styles.sidebarNav}>
            <button className={styles.active}>Minhas Inscrições</button>
            <button>Histórico</button>
            <button>Certificados</button>
            <button>Configurações</button>
          </nav>

          <div className={styles.sidebarFooter}>
            <button className={styles.logoutBtn}>Sair</button>
          </div>
        </aside>

        <main className={styles.contentArea}>
          <h2 className={styles.sectionTitle}>Minhas Inscrições</h2>
          
          <div className={styles.cardsContainer}>

            <div className={styles.card}>
              <div className={styles.cardStatus}>Confirmado</div>
              <h3>Mentoria de Jovens - Tech</h3>
              <p className={styles.date}>📅 12 de Março, 2026</p>
              <p className={styles.location}>📍 Online (Google Meet)</p>
              <button className={styles.actionBtn}>Ver Detalhes</button>
            </div>

            <div className={styles.card}>
              <div className={`${styles.cardStatus} ${styles.pending}`}>Pendente</div>
              <h3>Mentoria de Jovens - Tech</h3>
              <p className={styles.date}>📅 25 de Outubro, 2026</p>
              <p className={styles.location}>📍 Online (Google Meet)</p>
              <button className={styles.actionBtn}>Aguardando Aprovação</button>
            </div>
            
          </div>
        </main>

      </div>
    </div>
  );
};

export default Perfil;
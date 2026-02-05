import React from 'react';
import styles from './AcoesDaConnect.module.scss';

import imgReciclagem from '../../assets/reciclagem.png';
import imgTecnologia from '../../assets/tecnologia.jpg';
import imgEsporte from '../../assets/esporte.jpg';
import imgFamilia from '../../assets/familia.jpg';
import imgFuturo from '../../assets/futuro.jpg';
import imgInstituto from '../../assets/instituto.jpg';

const actionsData = [
  { 
    id: 1, 
    title: "Mutirão de reciclagem", 
    desc: "Coletar materiais recicláveis e orientar sobre descarte consciente.", 
    img: imgReciclagem 
  },
  { 
    id: 2, 
    title: "Aulas de Tecnologia", 
    desc: "Ensinar noções básicas de informática, internet segura e programação. Preparar jovens para o mercado de trabalho digital.", 
    img: imgTecnologia 
  },
  { 
    id: 3, 
    title: "Esporte e Inclusão", 
    desc: "Organizar treinos e jogos que incentivem a participação de todos. Promover disciplina, saúde e trabalho em equipe entre jovens.", 
    img: imgEsporte 
  },
  { 
    id: 4, 
    title: "Instituto grande familia", 
    desc: "Contribua com alimentos não perecíveis e ajude famílias em situação de vulnerabilidade.", 
    img: imgFamilia 
  },
  { 
    id: 5, 
    title: "Projeto Futuro na Escola", 
    desc: "Doe livros, cadernos, lápis, mochilas e canetas para ajudar jovens a continuarem seus estudos com mais estrutura.", 
    img: imgFuturo 
  },
  { 
    id: 6, 
    title: "Instituto Conecta Jovem", 
    desc: "Doe computadores usados, tablets ou celulares em bom estado para permitir que jovens tenham acesso ao mundo digital.", 
    img: imgInstituto 
  },
];

const AcoesDaConnect = () => {
  return (
    <section className={styles.actionsSection}>
      <h2 className={styles.title}>Ações da Connect</h2>
      <h3 className={styles.subtitle}>Junte-se a quem acredita na mudança. Apoie, participe e transforme vidas através de ações sociais que geram impacto real nas comunidades.</h3>
      
      <div className={styles.cardContainer}>
        {actionsData.map((action) => (
          <div key={action.id} className={styles.card}>
            <div className={styles.imageWrapper}>
                <img src={action.img} alt={action.title} />
            </div>
            <div className={styles.cardContent}>
                <h3>{action.title}</h3>
                <p>{action.desc}</p>
                <button className={styles.cardBtn}>Quero Participar</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AcoesDaConnect;
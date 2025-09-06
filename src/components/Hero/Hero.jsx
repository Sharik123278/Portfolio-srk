import React from "react";

import styles from "./Hero.module.css";
import { getImageUrl } from "../../utils";

export const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Hi, I'm Sharik Khan</h1>
        <p className={styles.description}>
          I'm a full-stack developer with 6 months experience in ReactJS and
          Spring boot. Reach out if you'd like to learn more!  
        </p>
        <a href="https://drive.google.com/file/d/1XsVSIIdiQ00pxcVkFymy44tsH5t_qIFq/view?usp=drivesdk"
         target="_blank"
          rel="noopener noreferrer"
        className={styles.contactBtn}>
          Download CV
        </a>
        
        {/* <a
          href="https://drive.google.com/file/d/1XsVSIIdiQ00pxcVkFymy44tsH5t_qIFq/view?usp=drivesdk"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.resumeBtn}
        >
          Download CV
        </a> */}
      </div>
      <img
        src={getImageUrl("hero/sssksk.png")}
        alt="Hero image of me"
        className={styles.heroImg}
      />
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  )
}

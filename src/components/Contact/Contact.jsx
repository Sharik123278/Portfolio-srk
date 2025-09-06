import React from "react";

import styles from "./Contact.module.css";
import { getImageUrl } from "../../utils";

export const Contact = () => {
  return (
    <footer id="contact" className={styles.container}>
      <div className={styles.text}>
        <h2>Contact</h2>
        <p>Feel free to reach out!</p>
      </div>
      <ul className={styles.links}>
        <li className={styles.link}>
          <img src={getImageUrl("contact/emailIcon.png")} alt="Email icon" />
          <a href="mailto:sharikkhan7361@gmail.com">Email.com/sharikkhan7361@gmail.com</a>
        </li>
        <li className={styles.link}>
          <img
            src={getImageUrl("contact/linkedinIcon.png")}
            alt="LinkedIn icon"
          />
          <a href="https://www.linkedin.com/in/sharik-khan-840220282">linkedin.com/Sharik-khan-840220282</a>
        </li>
        <li className={styles.link}>
          <img src={getImageUrl("contact/githubIcon.png")} alt="Github icon" />
          <a href="https://www.github.com/Sharik123278">github.com/Sharik123278</a>
        </li>
        <li className={styles.link}>
          <img src={getImageUrl("contact/phones.png")} alt="Phone icon" />
          <a href="">+91-9412833912</a>
        </li>
      </ul>
    </footer>
  );
};

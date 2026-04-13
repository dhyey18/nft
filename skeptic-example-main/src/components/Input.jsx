import styles from "./Input.module.css";

export const Input = ({dark, placeholder, ...rest}) => (
  <div className={`${styles.input} ${dark ? styles.dark : ""}`}>
    <input {...rest} placeholder={placeholder} />
    <label className={styles.placeholder}>{placeholder}</label>
  </div>
);



import styles from "./Select.module.css";

export const Select = ({placeholder, children, ...rest}) => (
  <div className={styles.select}>
    <label className={styles.placeholder}>{placeholder}</label>
    <select {...rest}>
      {children}
    </select>
  </div>
);


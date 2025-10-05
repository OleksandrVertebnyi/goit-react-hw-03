import styles from "./SearchBox.module.css";

export default function SearchBox({ value, onFilterChange }) {
  return (
    <div className={styles.box}>
      <p>Find contacts by name</p>
      <input
        type="text"
        value={value}
        onChange={(e) => onFilterChange(e.target.value)}
        className={styles.input}
      />
    </div>
  );
}

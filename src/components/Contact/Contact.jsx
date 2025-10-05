import { User, Phone } from "lucide-react";
import styles from "./Contact.module.css";

export default function Contact({ data, onDelete }) {
  const { id, name, number } = data;
  return (
    <div className={styles.contact}>
      <div>
        <p><User size={16} /> {name}</p>
        <p><Phone size={16} /> {number}</p>
      </div>
      <button onClick={() => onDelete(id)} className={styles.button}>Delete</button>
    </div>
  );
}

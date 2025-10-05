import { Formik, Form, Field, ErrorMessage } from "formik";
import { nanoid } from "nanoid";
import * as Yup from "yup";
import styles from "./ContactForm.module.css";

const ContactSchema = Yup.object().shape({
  name: Yup.string()
    .min(3, )
    .max(50, )
    .required(),
  number: Yup.string()
    .min(3, )
    .max(50, )
    .required(),
});

export default function ContactForm({ onAdd }) {
  return (
    <Formik
      initialValues={{ name: "", number: "" }}
      validationSchema={ContactSchema}
      onSubmit={(values, actions) => {
        onAdd({ id: nanoid(), ...values });
        actions.resetForm();
      }}
    >
      <Form className={styles.form}>
        <label className={styles.label}>
          Name
          <Field name="name" className={styles.input} />
          <ErrorMessage name="name" component="span" className={styles.error} />
        </label>
        <label className={styles.label}>
          Number
          <Field name="number" className={styles.input} />
          <ErrorMessage
            name="number"
            component="span"
            className={styles.error}
          />
        </label>
        <button type="submit" className={styles.button}>Add contact</button>
      </Form>
    </Formik>
  );
}

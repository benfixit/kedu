import styles from "./Button.module.css";

//@ts-ignore
export const Button = (props) => {
    const { text } = props;
    
    return (
        <button className={styles.button}>{text}</button>
    );
}
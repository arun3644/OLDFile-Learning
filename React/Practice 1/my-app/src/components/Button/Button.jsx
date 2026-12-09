export const Button = ({ text, cssName, onClick }) => {
    return (
        <button className={cssName} onClick={onClick}>
            {text}
        </button>
    )
}
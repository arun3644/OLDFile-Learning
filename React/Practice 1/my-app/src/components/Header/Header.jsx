export const Header = ({title, cssName,headerCSS}) => {
  return (
    <div className={headerCSS}>
      <h1 className={cssName}>
        {title}
      </h1>
    </div>
  )
}
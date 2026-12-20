import starFilled from "./star-filled.png";
import starEmpty from "./star-empty.png";
export const Star = (props) => {
  let starIcon = props.isFavorite ? starFilled : starEmpty;

  
  return (
    <button
      onClick={props.handleClick}
      aria-pressed={false}
      className="favorite-button"
    >
      <img
        src={props.isFilled ? starFilled : starEmpty}
        alt={props.isFilled?"Star is filed":"Star is empty"}
        className="favorite"
      />
    </button>
  );
};

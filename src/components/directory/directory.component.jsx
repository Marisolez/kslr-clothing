import CategoryItem from "../category-item/category-item.component";
import './directory.styles.scss'

const Directory = (props) => {
  return (
    <>
      <div className="directory-container">
        {props.categories.map((category) => (
          <CategoryItem key={category.id} category={category} />
          // <div key={id} className="category-container">
          //   <div className="background-image" style={{backgroundImage: `url(${imageUrl})`}}/>
          //   <div className="category-body-container">
          //     <h2>{title}</h2>
          //     <p>Shop Now</p>
          //   </div>
          // </div>
        ))}
      </div>
    </>
  );
};

export default Directory

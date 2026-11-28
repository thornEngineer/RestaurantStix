import { FaPlus } from "react-icons/fa";
import "./CategoriesHeader.scss";
import type { CategoriesHeaderProps } from "../../../interfaces/Category.interface";

const CategoriesHeader = ({ onCreate }: CategoriesHeaderProps) => {
  return (
    <header className="categories_header">
      <div className="categories_header_info">
        <h1 className="categories_header_title">Categories</h1>

        <p className="categories_header_description">Manage menu categories</p>
      </div>

      <button className="categories_header_button" onClick={onCreate}>
        <FaPlus />
        New Category
      </button>
    </header>
  );
};

export default CategoriesHeader;

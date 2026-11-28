import { useEffect, useState } from "react";
import "./CategoriesPage.scss";
import CategoriesGrid from "./components/CategoriesGrid";
import CategoriesHeader from "./components/CategoriesHeader";
import CategoriesSearch from "./components/CategoriesSearch";
import type { Category } from "../../interfaces/Category.interface";
import CategoryModal from "../../components/category/CategoryModal";
import DeleteCategoryModal from "../../components/category/DeleteCategoryModal";
import { useAppDispatch, useAppSelector } from "../../store/store";
import {
  deleteCategory,
  getCategories,
  getCategoryById,
} from "../../store/categories/categoryThunk";
import CategoryDetailsModal from "./components/CategoryDetailsModal";
import CategoryPagination from "./components/CategoryPagination";

const CategoriesPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [mode, setMode] = useState<"create" | "edit">("create");

  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null,
  );

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);

  const limit = 6;

  const dispatch = useAppDispatch();

  const categories = useAppSelector((state) => state.categories.categories);

  const selectedCategoryFromStore = useAppSelector(
    (state) => state.categories.selectedCategory,
  );

  const totalPages = useAppSelector((state) => state.categories.totalPages);

  useEffect(() => {
    dispatch(
      getCategories({
        page,
        limit,
        search: search.trim(),
      }),
    );
  }, [dispatch, page, search]);

  const handleSuccess = () => {
    dispatch(
      getCategories({
        page,
        limit,
        search: search.trim(),
      }),
    );
  };

  const handleCreate = () => {
    setMode("create");

    setSelectedCategory(null);

    setIsModalOpen(true);
  };

  const handleEdit = (category: Category) => {
    setMode("edit");

    setSelectedCategory(category);

    setIsModalOpen(true);
  };

  const handleDelete = (category: Category) => {
    setSelectedCategory(category);

    setIsDeleteOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedCategory) return;

    const result = await dispatch(deleteCategory(selectedCategory.id));

    if (deleteCategory.fulfilled.match(result)) {
      setIsDeleteOpen(false);
      setSelectedCategory(null);

      dispatch(
        getCategories({
          page,
          limit,
          search: search.trim(),
        }),
      );
    }
  };

  const handleView = async (id: string) => {
    const result = await dispatch(getCategoryById(id));

    if (getCategoryById.fulfilled.match(result)) {
      setIsDetailOpen(true);
    }
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  return (
    <section className="categories_page">
      <CategoriesHeader onCreate={handleCreate} />

      <CategoriesSearch search={search} onSearchChange={handleSearchChange} />

      <CategoriesGrid
        categories={categories}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onView={handleView}
      />

      <CategoryPagination
        page={page}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />

      <CategoryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        mode={mode}
        category={selectedCategory}
        onSuccess={handleSuccess}
      />

      <CategoryDetailsModal
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        category={selectedCategoryFromStore}
      />

      <DeleteCategoryModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onDelete={handleConfirmDelete}
        category={selectedCategory}
      />
    </section>
  );
};

export default CategoriesPage;

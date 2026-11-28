import { useEffect, useState } from "react";
import MenuGrid from "./components/MenuGrid";
import MenuHeader from "./components/MenuHeader";
import MenuSearch from "./components/MenuSearch";
import MenuPagination from "./components/MenuPagination";
import "./MenuPage.scss";

import type { Dish } from "../../interfaces/Menu.interface";

import MenuModal from "../../components/menu/MenuModal";
import DeleteDishModal from "../../components/menu/DeleteDishModal";

import { useAppDispatch, useAppSelector } from "../../store/store";

import { deleteDish, getDishById, getDishes } from "../../store/menu/dishThunk";
import type { MenuFilter } from "../../interfaces/Menu.interface";
import MenuFilters from "./components/MenuFilters";
import DishDetailsModal from "../../components/menu/DishDetailsModal";
import { getAllCategories } from "../../store/categories/categoryThunk";

const MenuPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [mode, setMode] = useState<"create" | "edit">("create");

  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState<MenuFilter>("All");

  const [page, setPage] = useState(1);

  const limit = 6;

  const dispatch = useAppDispatch();

  const dishes = useAppSelector((state) => state.menu.dishes);

  const totalPages = useAppSelector((state) => state.menu.totalPages);

  const categories = useAppSelector((state) => state.categories.allCategories);

  const selectedDishFromStore = useAppSelector(
    (state) => state.menu.selectedDish,
  );

  useEffect(() => {
    dispatch(
      getDishes({
        page,
        limit,
        search: search.trim() || undefined,
        categoryId: filter === "All" ? undefined : filter,
      }),
    );
  }, [dispatch, page, search, filter]);

  useEffect(() => {
    dispatch(getAllCategories());
  }, [dispatch]);

  const handleCreate = () => {
    setMode("create");
    setSelectedDish(null);
    setIsModalOpen(true);
  };

  const handleEdit = (dish: Dish) => {
    setMode("edit");
    setSelectedDish(dish);
    setIsModalOpen(true);
  };

  const handleDelete = (dish: Dish) => {
    setSelectedDish(dish);
    setIsDeleteOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedDish) return;

    await dispatch(deleteDish(selectedDish.id));

    setIsDeleteOpen(false);
    setSelectedDish(null);

    await dispatch(
      getDishes({
        page,
        limit,
        search: search.trim() || undefined,
        categoryId: filter === "All" ? undefined : filter,
      }),
    );
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleFilterChange = (value: MenuFilter) => {
    setFilter(value);
    setPage(1);
  };

  const handleMenuSuccess = async () => {
    await dispatch(
      getDishes({
        page,
        limit,
        search: search.trim() || undefined,
        categoryId: filter === "All" ? undefined : filter,
      }),
    );
  };

  const handleView = async (id: string) => {
    const result = await dispatch(getDishById(id));
    if (getDishById.fulfilled.match(result)) {
      setIsDetailOpen(true);
    }
  };

  return (
    <section className="menu_page">
      <MenuHeader onCreate={handleCreate} />

      <MenuSearch search={search} onSearchChange={handleSearchChange} />

      <MenuFilters
        categories={categories}
        filter={filter}
        onFilterChange={handleFilterChange}
      />

      <MenuGrid
        dishes={dishes}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onView={handleView}
      />

      <MenuPagination
        page={page}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />

      <MenuModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleMenuSuccess}
        mode={mode}
        dish={selectedDish}
      />

      <DishDetailsModal
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        dish={selectedDishFromStore}
      />

      <DeleteDishModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onDelete={handleConfirmDelete}
        dish={selectedDish}
      />
    </section>
  );
};

export default MenuPage;

import { useEffect } from "react";
import "./TableModal.scss";
import { IoClose } from "react-icons/io5";
import TableForm from "./TableForm";
import type { TableModalProps } from "../../interfaces/Table.interface";

const TableModal = ({
  isOpen,
  onClose,
  mode,
  table,
  onSuccess,
}: TableModalProps) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;
  return (
    <div className="table_modal_overlay" onClick={onClose}>
      <div className="table_modal" onClick={(event) => event.stopPropagation()}>
        <div className="table_modal_header">
          <h2>{mode === "create" ? "Add Table" : "Edit Table"}</h2>

          <button type="button" className="table_modal_close" onClick={onClose}>
            <IoClose size={22} />
          </button>
        </div>

        <div className="table_modal_body">
          <TableForm
            mode={mode}
            onCancel={onClose}
            table={table}
            onSuccess={onSuccess}
          />
        </div>
      </div>
    </div>
  );
};

export default TableModal;

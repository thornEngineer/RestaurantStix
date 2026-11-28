import { useEffect } from "react";
import { IoClose } from "react-icons/io5";
import type { TableDetailsModalProps } from "../../interfaces/Table.interface";
import "./TableDetailsModal.scss";

const TableDetailsModal = ({
  isOpen,
  onClose,
  table,
}: TableDetailsModalProps) => {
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

  if (!isOpen || !table) return null;

  return (
    <div className="table_details_overlay" onClick={onClose}>
      <div
        className="table_details_modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="table_details_header">
          <h2>Table #{table.number}</h2>

          <button
            type="button"
            className="table_details_close"
            onClick={onClose}
          >
            <IoClose size={22} />
          </button>
        </div>

        <div className="table_details_body">
          {table.image && (
            <div className="table_details_image">
              <img src={table.image} alt={`Table #${table.number}`} />
            </div>
          )}

          <div className="table_details_section">
            <h3>Table Information</h3>

            <div className="table_details_info">
              <div>
                <span>Table Number</span>
                <p>#{table.number}</p>
              </div>

              <div>
                <span>Capacity</span>
                <p>{table.capacity} guests</p>
              </div>

              <div>
                <span>Location</span>
                <p>{table.location}</p>
              </div>

              <div>
                <span>Status</span>
                <p>{table.restaurantStatusTable}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TableDetailsModal;

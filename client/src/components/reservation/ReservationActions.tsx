import { useEffect, useRef, useState } from "react";
import { FiEdit2, FiMoreVertical, FiTrash2 } from "react-icons/fi";
import "./ReservationActions.scss";
import type { ReservationActionsProps } from "../../interfaces/Reservation.interface";

const ReservationActions = ({
  reservation,
  onEdit,
  onDelete,
}: ReservationActionsProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="reservation_actions" ref={menuRef}>
      <button
        type="button"
        className="reservation_actions_button"
        onClick={() => setIsOpen(!isOpen)}
      >
        <FiMoreVertical />
      </button>

      {isOpen && (
        <div className="reservation_actions_menu">
          <button
            type="button"
            className="reservation_actions_item edit"
            onClick={() => {
              onEdit(reservation);
              setIsOpen(false);
            }}
          >
            <FiEdit2 size={18} />
            <span>Edit Reservation</span>
          </button>

          <button
            type="button"
            className="reservation_actions_item danger"
            onClick={() => {
              onDelete(reservation);
              setIsOpen(false);
            }}
          >
            <FiTrash2 size={18} />
            <span>Delete Reservation</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default ReservationActions;

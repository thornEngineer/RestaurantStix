import type { StatsCardProps } from "../../../interfaces/stats-card.interface";
import "./StatsCard.scss";

const StatsCard = ({ title, value, icon, onClick }: StatsCardProps) => {
  return (
    <section className="stats_card" onClick={onClick}>
      <div className="stats_card_icon">{icon}</div>
      <div className="stats_card_content">
        <h3 className="stats_card_title">{title}</h3>
        <span className="stats_card_value">{value}</span>
      </div>
    </section>
  );
};

export default StatsCard;

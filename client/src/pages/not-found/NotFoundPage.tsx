import { Link } from "react-router-dom";
import "./NotFoundPage.scss";

const NotFoundPage = () => {
  return (
    <section className="not_found">
      <div className="not_found_container">
        <h1 className="not_found_code">404</h1>

        <h2 className="not_found_title">Page Not Found</h2>

        <p className="not_found_text">
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>

        <div className="not_found_actions">
          <Link to="/dashboard" className="not_found_button">
            Back
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFoundPage;

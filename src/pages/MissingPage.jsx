import { Link } from "react-router-dom";

const MissingPage = () => (
  <div>
    <h1>404 · Page not found</h1>
    <Link to="/">Return to shelf</Link>
  </div>
);

export default MissingPage;

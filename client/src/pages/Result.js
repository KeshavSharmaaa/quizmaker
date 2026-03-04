import { useLocation } from "react-router-dom";

function Result() {
  const location = useLocation();
  const data = location.state;

  if (!data) return <p>No result data available.</p>;

  return (
    <div>
      <h2>Quiz Result</h2>
      <p>Score: {data.score} / {data.total}</p>
      <p>Message: {data.message}</p>
    </div>
  );
}

export default Result;
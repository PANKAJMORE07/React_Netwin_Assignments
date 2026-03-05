import { useParams } from "react-router-dom";

function TaskDetails() {

  const { id } = useParams();

  return (

    <div>

      <h2>Task Details</h2>

      <p>Task ID: {id}</p>

    </div>

  );
}

export default TaskDetails;
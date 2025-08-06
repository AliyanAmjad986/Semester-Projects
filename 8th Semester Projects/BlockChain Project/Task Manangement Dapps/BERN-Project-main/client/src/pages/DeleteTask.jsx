import { useState } from "react";
import Navigation from "../components/Navigation";

const DeleteTask = ({ state }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [modalContent, setModalContent] = useState("");

  const closeModal = () => {
    setModalVisible(false);
    setModalContent("");
  };

  const { contract, account } = state;

  const deleteTask = async (event) => {
    event.preventDefault();
    const taskID = document.querySelector("#taskID").value;

    try {
      const res = await fetch(`http://localhost:3000/api/ethereum/delete-task/${taskID}`, {
        method: "DELETE",  // Changed to DELETE request for task deletion
        headers: {
          "content-type": "application/json",
        },
      });

      const data = await res.json();

      if (data.status === 200) {
        await contract.methods.deleteTask(taskID).send({ from: account });
        setModalContent(`Task ID ${taskID} has been successfully deleted`);
        setModalVisible(true);
      } else {
        throw new Error("Task cannot be deleted");
      }
    } catch (error) {
      setModalContent("Error: Task could not be deleted");
      setModalVisible(true);
    }
  };

  return (
    <>
      <Navigation />
      <div className="delete_task todo_btn">
        <form onSubmit={deleteTask}>
          <label>
            Task ID:
            <input id="taskID" type="text" />
          </label>
          <button type="submit">Delete Task</button>
        </form>

        {modalVisible && (
          <div className="modal">
            <div className="modal-content">
              <span className="close" onClick={closeModal}>
                &times;
              </span>
              <p>{modalContent}</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default DeleteTask;

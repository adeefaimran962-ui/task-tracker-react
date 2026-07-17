function TaskList({
  tasks,
  deleteTask,
  toggleComplete,
  editTask,
  saveTask,
  editIndex,
  editText,
  setEditText,
}) {
  return (
    <div>
      <h2>Task List</h2>

      {tasks.length === 0 ? (
        <p>No tasks available. Add your first task!</p>
      ) : (
        tasks.map((task, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "10px",
            }}
          >
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleComplete(index)}
            />

            {editIndex === index ? (
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                style={{
                  flex: 1,
                  padding: "5px",
                }}
              />
            ) : (
              <span
                style={{
                  flex: 1,
                  textDecoration: task.completed
                    ? "line-through"
                    : "none",
                }}
              >
                {task.text}
              </span>
            )}

            {editIndex === index ? (
              <button onClick={() => saveTask(index)}>
                Save
              </button>
            ) : (
              <button onClick={() => editTask(index)}>
                Edit
              </button>
            )}

            <button onClick={() => deleteTask(index)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default TaskList;
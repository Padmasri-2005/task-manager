import React, { useState } from "react";

const initialTasks = {
  todo: [
    { id: 1, title: "Design UI", user: "https://i.pravatar.cc/40?img=1" },
    { id: 2, title: "Create Sidebar", user: "https://i.pravatar.cc/40?img=2" }
  ],
  progress: [
    { id: 3, title: "Build Topbar", user: "https://i.pravatar.cc/40?img=3" }
  ],
  done: [
    { id: 4, title: "Project Setup", user: "https://i.pravatar.cc/40?img=4" }
  ]
};

function TaskManager() {
  const [tasks, setTasks] = useState(initialTasks);
  const [showModal, setShowModal] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskStatus, setTaskStatus] = useState("todo");

  const openAddModal = () => {
    setEditTask(null);
    setTaskTitle("");
    setTaskStatus("todo");
    setShowModal(true);
  };

  const openEditModal = (status, task) => {
    setEditTask({ ...task, status });
    setTaskTitle(task.title);
    setTaskStatus(status);
    setShowModal(true);
  };

  const saveTask = () => {
    if (!taskTitle.trim()) return;

    const updatedTasks = { ...tasks };

    // Remove from old status if editing
    if (editTask) {
      updatedTasks[editTask.status] = updatedTasks[
        editTask.status
      ].filter(t => t.id !== editTask.id);
    }

    // Add to new status
    updatedTasks[taskStatus].push({
      id: editTask ? editTask.id : Date.now(),
      title: taskTitle,
      user: editTask ? editTask.user : "https://i.pravatar.cc/40"
    });

    setTasks(updatedTasks);
    setShowModal(false);
  };

  const deleteTask = (status, id) => {
    setTasks({
      ...tasks,
      [status]: tasks[status].filter(t => t.id !== id)
    });
  };

  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">TaskMinder</h2>
        <ul>
          <li>Dashboard</li>
          <li>Projects</li>
          <li className="active">Tasks</li>
          <li>Calendar</li>
        </ul>
        <button className="logout">Log out</button>
      </aside>

      {/* Main */}
      <main className="main">
        {/* Topbar */}
        <div className="topbar">
          <input type="text" placeholder="Search" />
          <div className="profile">
            <button className="new-task" onClick={openAddModal}>
              + New Task
            </button>
            <img src="https://i.pravatar.cc/40?img=8" alt="user" />
          </div>
        </div>

        <h2 className="title">Tasks</h2>

        {/* Board */}
        <div className="board">
          {["todo", "progress", "done"].map(status => (
            <div className={`column ${status}`} key={status}>
              <h3>
                {status === "todo" && "To Do"}
                {status === "progress" && "In Progress"}
                {status === "done" && "Done"}
              </h3>

              {tasks[status].map(task => (
                <div className="card" key={task.id}>
                  <div className="card-header">
                    <img src={task.user} alt="avatar" />

                    <div className="card-actions">
                      <button onClick={() => openEditModal(status, task)}>
                        ✏️
                      </button>
                      <button onClick={() => deleteTask(status, task.id)}>
                        🗑
                      </button>
                    </div>
                  </div>

                  <p>{task.title}</p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </main>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>{editTask ? "Edit Task" : "Add Task"}</h3>

            <input
              type="text"
              placeholder="Task title"
              value={taskTitle}
              onChange={e => setTaskTitle(e.target.value)}
            />

            <select
              value={taskStatus}
              onChange={e => setTaskStatus(e.target.value)}
            >
              <option value="todo">To Do</option>
              <option value="progress">In Progress</option>
              <option value="done">Done</option>
            </select>

            <div className="modal-actions">
              <button onClick={() => setShowModal(false)}>Cancel</button>
              <button className="save" onClick={saveTask}>
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TaskManager;

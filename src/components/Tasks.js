import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../redux/taskSlice";

function Task({ task }) {
    const dispatch = useDispatch();
    const [editing, setEditing] = useState(false);
    const [newDesc, setNewDesc] = useState(task.description);

    const handleEdit = () => {
        if (editing && newDesc.trim()) {
        dispatch(editTask({ id: task.id, description: newDesc }));
        }
        setEditing(!editing);
    };

    return (
        <div className="task">
        <input
            type="checkbox"
            checked={task.isDone}
            onChange={() => dispatch(toggleTask(task.id))}
        />
        {editing ? (
            <input
            type="text"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            />
        ) : (
            <span style={{ textDecoration: task.isDone ? "line-through" : "none" }}>
            {task.description}
            </span>
        )}
        <button onClick={handleEdit}>{editing ? "Save" : "Edit"}</button>
        </div>
    );
}

export default Task;

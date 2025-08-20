import React from "react";
import { useSelector, useDispatch } from "react-redux";
import Task from "./Tasks";
import { setFilter } from "../redux/taskSlice";

function ListTask() {
    const dispatch = useDispatch();
    const { list, filter } = useSelector((state) => state.tasks);

    const filteredTasks = list.filter((task) => {
        if (filter === "done") return task.isDone;
        if (filter === "not") return !task.isDone;
        return true;
    });

    return (
        <div className="filter-buttons">
        <div>
            <button onClick={() => dispatch(setFilter("all"))}>All</button>
            <button onClick={() => dispatch(setFilter("done"))}>Done</button>
            <button onClick={() => dispatch(setFilter("not"))}>Not Done</button>
        </div>
        {filteredTasks.map((task) => (
            <Task key={task.id} task={task} />
        ))}
        </div>
    );
}

export default ListTask;

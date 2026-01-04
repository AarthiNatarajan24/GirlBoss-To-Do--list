import React from "react";
import { motion } from "framer-motion";
import "./TaskCard.css";

const TaskCard = ({ task, onDelete, onToggle }) => {
  return (
   <motion.div
   
  layout
  initial={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
  exit={{ opacity: 0, scale: 0.8 }}
  transition={{ duration: 0.3 }}
  className="task-card"
>

      
     <span
        style={{
          textDecoration: task.completed ? "line-through" : "none",
          color: task.completed ? "#999" : "#ff5fa2",
          cursor: "pointer",
        }}
        onClick={onToggle}
      >
        {task.text}
      </span>

      <div>
        {/* 👉 ADD THIS PART HERE */}
        {task.completed && (
          <button onClick={onToggle} style={{ marginRight: "8px" }}>
            ↩️ Undo
          </button>
        )}
        <button onClick={onDelete}>🗑</button>
      </div>
    </motion.div>
  );
};

export default TaskCard;
import React from 'react';
import { Calendar, Trash2, Edit2, CheckCircle, Clock, AlertTriangle } from 'lucide-react';

const TaskCard = ({ task, onToggleComplete, onEdit, onDelete }) => {

  const formatDueDate = (dateString) => {
    if (!dateString) return 'No due date';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };


  const isOverdue = (dateString) => {
    if (!dateString || task.status === 'completed') return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return new Date(dateString) < today;
  };


  const getPriorityStyle = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-rose-500/10 text-rose-400 border border-rose-500/20';
      case 'medium':
        return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
      case 'low':
        return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
      default:
        return 'bg-slate-500/10 text-slate-400 border border-slate-500/20';
    }
  };

  return (
    <div className={`relative flex flex-col justify-between overflow-hidden rounded-xl border bg-slate-900/60 p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
      task.status === 'completed' 
        ? 'border-emerald-500/20 opacity-75' 
        : 'border-slate-800 hover:border-slate-700'
    }`}>
      {}
      <div className={`absolute top-0 left-0 h-1 w-full ${
        task.status === 'completed' 
          ? 'bg-emerald-500' 
          : isOverdue(task.dueDate) 
            ? 'bg-rose-500' 
            : 'bg-blue-500'
      }`}></div>

      <div>
        {}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full capitalize ${getPriorityStyle(task.priority)}`}>
            {task.priority}
          </span>
          <span className={`flex items-center gap-1.5 text-xs font-medium ${
            task.status === 'completed' 
              ? 'text-emerald-400' 
              : isOverdue(task.dueDate)
                ? 'text-rose-400 animate-pulse'
                : 'text-slate-400'
          }`}>
            {task.status === 'completed' ? (
              <>
                <CheckCircle className="h-3.5 w-3.5" />
                Completed
              </>
            ) : isOverdue(task.dueDate) ? (
              <>
                <AlertTriangle className="h-3.5 w-3.5" />
                Overdue
              </>
            ) : (
              <>
                <Clock className="h-3.5 w-3.5 text-blue-400" />
                Pending
              </>
            )}
          </span>
        </div>

        {}
        <h3 className={`text-lg font-bold text-white transition-all ${
          task.status === 'completed' ? 'line-through text-slate-500' : ''
        }`}>
          {task.title}
        </h3>

        {}
        <p className={`mt-2 text-sm text-slate-400 line-clamp-3 leading-relaxed ${
          task.status === 'completed' ? 'text-slate-600' : ''
        }`}>
          {task.description || 'No description provided.'}
        </p>
      </div>

      {}
      <div className="mt-6 flex flex-col gap-4">
        {}
        <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
          <Calendar className="h-4 w-4 text-slate-500" />
          <span className={isOverdue(task.dueDate) ? 'text-rose-400 font-semibold' : ''}>
            {formatDueDate(task.dueDate)}
          </span>
        </div>

        <div className="flex h-px bg-slate-800/80 w-full"></div>

        {}
        <div className="flex items-center justify-between">
          {}
          <button
            onClick={() => onToggleComplete(task)}
            className={`flex items-center gap-1.5 rounded-lg py-1.5 px-3 text-xs font-semibold border transition-all cursor-pointer ${
              task.status === 'completed'
                ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20'
                : 'border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            {task.status === 'completed' ? 'Mark Pending' : 'Mark Completed'}
          </button>

          {}
          <div className="flex items-center gap-2">
            <button
              onClick={() => onEdit(task)}
              className="p-2 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
              title="Edit Task"
            >
              <Edit2 className="h-4 w-4" />
            </button>
            <button
              onClick={() => onDelete(task._id)}
              className="p-2 rounded-lg text-slate-400 hover:bg-rose-950/40 hover:text-rose-400 transition-colors cursor-pointer"
              title="Delete Task"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;

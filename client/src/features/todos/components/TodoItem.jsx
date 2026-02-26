import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Circle, Clock, Trash2, ArrowRight } from 'lucide-react';

const TodoItem = ({ todo, onUpdate, onDelete }) => {
    const getStatusStyles = (status) => {
        switch (status) {
            case 'Completed': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
            case 'In-Progress': return 'bg-blue-100 text-blue-700 border-blue-200';
            default: return 'bg-slate-100 text-slate-600 border-slate-200';
        }
    };

    const statusIcons = {
        'Completed': <CheckCircle2 className="w-5 h-5 text-emerald-500" />,
        'In-Progress': <Clock className="w-5 h-5 text-blue-500 animate-pulse" />,
        'Pending': <Circle className="w-5 h-5 text-slate-400" />,
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            whileHover={{ scale: 1.01, transition: { duration: 0.2 } }}
            className="group bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-amber-200 transition-all mb-4 relative overflow-hidden"
        >
            <div className="absolute top-0 left-0 w-1 h-full bg-amber-400 opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="flex justify-between items-start gap-4">
                <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                        {statusIcons[todo.status]}
                        <h3 className={`text-lg font-bold tracking-tight ${todo.status === 'Completed' ? 'line-through text-slate-300' : 'text-slate-800'}`}>
                            {todo.title}
                        </h3>
                    </div>

                    {todo.description && (
                        <p className="text-slate-500 text-sm leading-relaxed ml-8 line-clamp-2">
                            {todo.description}
                        </p>
                    )}

                    <div className="flex items-center gap-3 mt-4 ml-8">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getStatusStyles(todo.status)}`}>
                            {todo.status}
                        </span>
                        <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {new Date(todo.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                        </span>
                    </div>
                </div>

                <div className="flex flex-col items-end gap-3 translate-x-2 opacity-80 group-hover:opacity-100 group-hover:translate-x-0 transition-all">
                    <select
                        value={todo.status}
                        onChange={(e) => onUpdate(todo._id, { status: e.target.value })}
                        className="text-[10px] font-bold border border-slate-200 rounded-lg py-1.5 px-2 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-amber-400 cursor-pointer hover:bg-white"
                    >
                        <option value="Pending"> Pending</option>
                        <option value="In-Progress">In-Progress</option>
                        <option value="Completed">Completed</option>
                    </select>

                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => onDelete(todo._id)}
                        className="p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                        title="Delete task"
                    >
                        <Trash2 className="w-5 h-5" />
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
};

export default TodoItem;

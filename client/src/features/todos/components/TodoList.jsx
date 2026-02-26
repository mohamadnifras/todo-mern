import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutList } from 'lucide-react';
import TodoItem from './TodoItem';

const TodoList = ({ todos, onUpdate, onDelete }) => {
    if (todos.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-100 flex flex-col items-center"
            >
                <div className="bg-slate-50 p-4 rounded-2xl text-slate-200 mb-4">
                    <LayoutList className="w-12 h-12" />
                </div>
                <p className="text-slate-400 font-bold text-lg">Your backlog is clear.</p>
                <p className="text-slate-300 text-sm">Add a new task above to get started.</p>
            </motion.div>
        );
    }

    return (
        <div className="space-y-2">
            <AnimatePresence>
                {todos.map(todo => (
                    <TodoItem
                        key={todo._id}
                        todo={todo}
                        onUpdate={onUpdate}
                        onDelete={onDelete}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
};

export default TodoList;

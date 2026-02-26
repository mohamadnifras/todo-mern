import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, ListChecks, Type, AlignLeft } from 'lucide-react';

const TodoForm = ({ onSubmit }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        status: 'Pending'
    });
    const [isFocused, setIsFocused] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.title.trim()) return;
        onSubmit(formData);
        setFormData({ title: '', description: '', status: 'Pending' });
        setIsFocused(false);
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`bg-white rounded-3xl p-6 border-2 transition-all duration-300 shadow-sm mb-10 ${isFocused ? 'border-amber-400 shadow-amber-100 shadow-xl' : 'border-slate-100'
                }`}
        >
            <form onSubmit={handleSubmit} onFocus={() => setIsFocused(true)}>
                <div className="flex items-center gap-2 mb-6 text-slate-800">
                    <div className="bg-amber-100 p-2 rounded-xl text-amber-600">
                        <ListChecks className="w-5 h-5" />
                    </div>
                    <h2 className="text-xl font-bold tracking-tight">Create New Task</h2>
                </div>

                <div className="space-y-4">
                    <div className="relative group">
                        <div className="absolute left-4 top-3 text-slate-300 group-focus-within:text-amber-500 transition-colors">
                            <Type className="w-4 h-4" />
                        </div>
                        <input
                            type="text"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-transparent rounded-2xl focus:outline-none focus:bg-white focus:border-amber-100 transition-all font-medium placeholder:text-slate-400"
                            placeholder="Task Title"
                            required
                        />
                    </div>

                    <div className="relative group">
                        <div className="absolute left-4 top-3 text-slate-300 group-focus-within:text-amber-500 transition-colors">
                            <AlignLeft className="w-4 h-4" />
                        </div>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-transparent rounded-2xl focus:outline-none focus:bg-white focus:border-amber-100 transition-all font-medium placeholder:text-slate-400 resize-none"
                            placeholder="Task Description"
                            rows="2"
                        />
                    </div>
                </div>

                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full mt-6 bg-amber-400 hover:bg-amber-500 text-amber-950 font-extrabold py-4 px-6 rounded-2xl shadow-lg shadow-amber-200 transition-all flex items-center justify-center gap-2 group"
                >
                    <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                    Add to My List
                </motion.button>
            </form>
        </motion.div>
    );
};

export default TodoForm;

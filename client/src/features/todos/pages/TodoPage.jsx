import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid, CheckCircle, ListTodo, AlertCircle, RefreshCcw, Sparkles } from 'lucide-react';
import * as todoApi from '../services/todoApi';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import Pagination from '../components/Pagination';
import Loader from '../../../shared/components/Loader';

const TodoPage = () => {
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const limit = 5;

    const fetchTodos = async (currentPage) => {
        try {
            setLoading(true);
            const response = await todoApi.getTodos(currentPage, limit);
            if (response.data.success) {
                setTodos(response.data.data.todos || []);
                setTotalPages(response.data.data.totalPages || 1);
                setError(null);
            }
        } catch (err) {
            setError('Connection Error: Is the API server awake?');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTodos(page);
    }, [page]);

    const handleCreate = async (data) => {
        try {
            await todoApi.createTodo(data);
            if (page === 1) fetchTodos(1);
            else setPage(1);
        } catch (err) {
            console.error(err);
        }
    };

    const handleUpdate = async (id, data) => {
        try {
            await todoApi.updateTodo(id, data);
            fetchTodos(page);
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        try {
            await todoApi.deleteTodo(id);
            fetchTodos(page);
        } catch (err) {
            console.error(err);
        }
    };

    const completedCount = todos.filter(t => t.status === 'Completed').length;
    const progressPercentage = todos.length > 0 ? (completedCount / todos.length) * 100 : 0;

    return (
        <div className="min-h-screen bg-[#F8FAFC]">
            <div className="max-w-2xl mx-auto py-16 px-6">
                {/* Header Section */}
                <header className="mb-12 relative">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-3 mb-2"
                    >
                        <div className="bg-amber-400 p-2 rounded-xl text-amber-950 shadow-lg shadow-amber-200">
                            <LayoutGrid className="w-6 h-6" />
                        </div>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                            TODO-List<span className="text-amber-500"> .</span>
                        </h1>
                    </motion.div>

                    <div className="mt-8 grid grid-cols-2 gap-4">
                        <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-3">
                            <div className="bg-emerald-50 text-emerald-600 p-2 rounded-xl">
                                <CheckCircle className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[10px] uppercase tracking-widest font-black text-slate-400">Completed</p>
                                <p className="text-xl font-bold text-slate-800">{completedCount}</p>
                            </div>
                        </div>
                        <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-3">
                            <div className="bg-blue-50 text-blue-600 p-2 rounded-xl">
                                <ListTodo className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-[10px] uppercase tracking-widest font-black text-slate-400">Open Tasks</p>
                                <p className="text-xl font-bold text-slate-800">{todos.length - completedCount}</p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Content Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <TodoForm onSubmit={handleCreate} />

                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                            Current Objectives
                            <div className="h-px w-8 bg-slate-200" />
                        </h2>
                        <button
                            onClick={() => fetchTodos(page)}
                            className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-full transition-all"
                            title="Refresh list"
                        >
                            <RefreshCcw className="w-4 h-4" />
                        </button>
                    </div>

                    {error && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-rose-50 border border-rose-100 text-rose-600 p-5 rounded-3xl mb-8 flex items-center gap-4"
                        >
                            <AlertCircle className="w-6 h-6 shrink-0" />
                            <p className="text-sm font-bold leading-tight">{error}</p>
                        </motion.div>
                    )}

                    <div className="relative">
                        <AnimatePresence mode='wait'>
                            {loading ? (
                                <motion.div
                                    key="loader"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                >
                                    <Loader />
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="list"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                >
                                    <TodoList
                                        todos={todos}
                                        onUpdate={handleUpdate}
                                        onDelete={handleDelete}
                                    />
                                    <Pagination
                                        currentPage={page}
                                        totalPages={totalPages}
                                        onPageChange={setPage}
                                    />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default TodoPage;

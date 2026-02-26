const Loader = () => {
    return (
        <div className="flex justify-center items-center py-10">
            <div className="relative">
                <div className="h-12 w-12 rounded-full border-t-2 border-b-2 border-amber-400 animate-spin"></div>
                <div className="absolute top-0 left-0 h-12 w-12 rounded-full border-l-2 border-r-2 border-transparent animate-pulse"></div>
            </div>
        </div>
    );
};

export default Loader;

const Sidebar = ({ topics, onSelect }) => {
  return (
    <div className="w-60 bg-slate-800 text-white p-4">
      {topics.map((t) => (
        <button
          key={t}
          onClick={() => onSelect(t)}
          className="block w-full text-left mb-2 p-2 rounded hover:bg-slate-700"
        >
          {t}
        </button>
      ))}
    </div>
  );
};

export default Sidebar;



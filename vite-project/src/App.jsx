import { useState } from "react";
import "./App.css";

function App() {
  let [value, setValue] = useState("");
  let [search, setSearch] = useState("");
  let [AllValue, setAllValue] = useState([
    { name: "Sample Task", isdone: false },
  ]);
  let [mode, setMode] = useState(true);

  function HnadleForm(e) {
    e.preventDefault();
    if (value !== "") {
      setAllValue([...AllValue, { name: value, isdone: false }]);
      setValue("");
    }
  }

  function HandleDelete(index) {
    let val = AllValue.filter((_, idx) => idx !== index);
    setAllValue(val);
  }

  function HandleAllUperCase() {
    let val = AllValue.map((item) => {
      return { name: item.name.toUpperCase(), isdone: false };
    });
    setAllValue(val);
  }

  function HandleOneUperCase(index) {
    let val = AllValue.map((item, idx) => {
      if (idx === index) {
        return { name: item.name.toUpperCase(), isdone: false };
      }
      return item;
    });
    setAllValue(val);
  }

  function HandleDone(index) {
    let val = AllValue.map((item, idx) => {
      if (idx === index) {
        return { ...item, isdone: !item.isdone };
      }
      return item;
    });
    setAllValue(val);
  }

  function HandleFilter() {
    let result = AllValue.filter((item) =>
      item.name.toLowerCase().startsWith(search.toLowerCase())
    );
    setAllValue(result);
  }

  let total = AllValue.length;
  let last =
    AllValue.length > 0 ? AllValue[AllValue.length - 1].name : "No task";

  return (
    <div
      className={`min-h-screen w-full p-6 ${
        mode ? "bg-pink-100" : "bg-gray-400"
      } ${mode ? "text-gray-400" : "text-gray-100"}`}
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-700">
          Total: {total} | Last: {last}
        </h2>
        <button
          onClick={() => setMode(!mode)}
          className="px-4 py-2 bg-indigo-500 text-white rounded-lg shadow hover:bg-indigo-600"
        >
          Toggle Theme
        </button>
      </div>

      {/* Add & Search Inputs */}
      <form
        onSubmit={HnadleForm}
        className="flex gap-3 items-center mb-6 flex-wrap"
      >
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Add Task..."
          className="flex-1 px-3 py-2 border rounded-lg shadow focus:outline-none focus:ring-2 focus:ring-pink-400"
        />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search Task..."
          className="flex-1 px-3 py-2 border rounded-lg shadow focus:outline-none focus:ring-2 focus:ring-green-400"
        />

        <button
          type="button"
          onClick={HandleFilter}
          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
        >
          Search
        </button>

        <button
          type="submit"
          className="px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600"
        >
          Add
        </button>
      </form>

      {/* Todo List */}
      <ul className="space-y-4">
        {AllValue.map((item, index) => (
          <li
            key={index}
            className="flex justify-between items-center p-4 bg-white rounded-lg shadow"
          >
            <span
              className={`${
                item.isdone ? "line-through text-gray-400" : "text-gray-800"
              }`}
            >
              {item.name}
            </span>

            <div className="flex gap-2">
              <button
                onClick={() => HandleOneUperCase(index)}
                className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
              >
                Upper One
              </button>
              <button
                onClick={() => HandleDone(index)}
                className="px-3 py-1 bg-purple-500 text-white text-sm rounded hover:bg-purple-600"
              >
                IsDone
              </button>
              <button
                onClick={() => HandleDelete(index)}
                className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6">
        <button
          onClick={HandleAllUperCase}
          className="px-5 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
        >
          All UpperCase
        </button>
      </div>
    </div>
  );
}

export default App;

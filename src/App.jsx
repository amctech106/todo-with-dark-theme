import { useState } from "react";
import { MdDarkMode, MdLightMode } from "react-icons/md";

function App() {
  const [todos, setTodo] = useState([]);
  const [darkMode, SetMode] = useState(false);

  const formHandle = (e) => {
    e.preventDefault();
    const val = e.target[0].value;
    setTodo([...todos, val]);
    e.target[0].value=""
    
  };

  return (
    <div
      className={`${darkMode ? "dark" : ""} bg-white text-black dark:bg-black dark:text-white w-screen h-screen`}
    >
      <nav className="flex justify-center items-center space-x-25 font-extrabold dark:bg-black  py-10 w-screen h-2 shadow-2xl dark:shadow-white/10 text-xl" >
        <div> Home </div>
        <div> Services </div>
        <div> About </div>
        <div> Contact </div>
        <button
          onClick={() => {
            SetMode(!darkMode);
          }}
        >
          {darkMode ? <MdDarkMode /> : <MdLightMode />}
        </button>
      </nav>
      <h1 className="text-center mt-15 font-extrabold text-3xl">TODO APP</h1>

      <div className="w-120 h-200 bg-white dark:bg-black dark:text-white shadow-2xl dark:shadow-white/10 mt-10 mr-auto ml-auto rounded-4xl py-6">
        <form onSubmit={formHandle} className="">
          <div className="flex items-center justify-center gap-8 ">
            <input
              type="text"
              className="py-2 rounded-xl border-2 border-blue-500 focus:border-blue-700 w-2xs"
            />
            <button className="py-2 rounded-xl bg-blue-500 w-20 text-white font-extrabold">
              Add
            </button>
          </div>
          <div>
            {todos.map((item, index) => {
              return (
                <div className=" flex justify-between font-extrabold py-2 mt-3 mr-10 ml-10">
                  <span className="ml-1">{index + 1}</span> - {item}
                  <button className="py-2 rounded-xl bg-red-500 w-20 text-white ml-6">Delete</button>
                  <button className="py-2 rounded-xl bg-amber-500 w-20 text-white ml-4">Delete</button>
                </div>
              );
            })}
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;

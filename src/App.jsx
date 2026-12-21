import { useState } from "react";
import { MdDarkMode, MdLightMode } from "react-icons/md";

function App() {
  const [todos, setTodo] = useState([]);
  const [darkMode, SetMode] = useState(false);

  const formHandle = (e) => {
    e.preventDefault();
    const val = e.target[0].value;
    setTodo([...todos, val]);
    e.target[0].value="";
    
  };

  const inputhandle = () => {
  return {formHandle };
  };
  


  const deleteHandle = (index) => {
   const newTodos = [...todos];
    newTodos.splice(index, 1);
    setTodo(newTodos);
  };

  const editTask = (index) => {
    const newValue = prompt("Enter new value", todos[index]);

   setTodo((oldTodo)=>
   oldTodo.map((todo, i) => (i === index ? newValue : todo)))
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
  
       <div className="w-100 h-120 bg-white dark:bg-gray-900 dark:text-white shadow-2xl dark:shadow-white/10 mt-15 mr-auto ml-auto rounded-3xl">
       <h1 className="text-center text-4xl font-bold py-3">TODO APP</h1>
      <form onSubmit={formHandle}>
        
          <div className="mt-5 mr-4 ml-4">
            <input
              type="text"
              placeholder="Add a new task..."
              className="px-4 py-2 rounded-lg w-60 border-b-blue-500 border-2"
              onChange={inputhandle}
            />
            <button
              className="bg-blue-500 text-white px-10 py-2 rounded-lg ml-3 border-3 border-blue-500 w-25"
              type="submit"
            >
              Add
            </button>

            <div className="mt-5 font-bold">
              {todos.map((item, index) => {
                return (
                  <div className="flex justify-between relative mt-4 ml-4 mr-4">
                    <div className="w-40">
                      {index + 1} - {item}
                    </div>
                    <div>
                      {
                        <button
                          type="button"
                          className="bg-amber-500 text-white py-2 rounded-lg  w-20 "
                          onClick={() => editTask(index)}
                        >
                          Edit
                        </button>
                      }
                    </div>
                    <div>
                      {
                        <button
                          type="button"
                          className="bg-red-500  text-amber-50 w-20 py-2 rounded-lg"
                          onClick={() => deleteHandle(index)}
                        >
                          Delete
                        </button>
                      }
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
      </form>
      </div>
    </div>
  );
}

export default App;

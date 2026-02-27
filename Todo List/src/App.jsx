import React, { useState, useEffect, useRef } from "react";
import { FaTrash } from "react-icons/fa";
import { FaPencil } from "react-icons/fa6";
function App() {
  const [date, setdate] = useState(new Date());
  const [day, setday] = useState(new Date());
  const [todo, setTodo] = useState([]);
  const [name, setname] = useState("");
  const change = (e) => {
    setname(e.target.value);
  };
  useEffect(() => {
    const saved = localStorage.getItem("todo");
    if (saved) {
      setTodo(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todo", JSON.stringify(todo));

    console.log(todo + "saved");
  }, [todo]);
  useEffect(() => {
    setday(new Date());
  }, []);
  useEffect(() => {
    setdate(new Date());
  }, []);
  const blank = (e) => {
    e.key == "Enter" && name.trim() !== ""
      ? (setTodo([...todo, { id: Date.now(), text: name, done: false }]),
        setname(""))
      : null;
  };
  const edit = (id) => {
    const target = todo.find((item) => id == item.id);
    if (target) {
      setname(target.text);
 
    }
    del(id);
  };
  const toggle = (id) => {
    setTodo(
      todo.map((item) => (item.id == id ? { ...item, done: !item.done } : item))
    );
  };
  const del = (id) => {
    setTodo(todo.filter((item) => item.id != id));
  };
  const blankbtn = () => {
    name.trim() != "" &&
      setTodo([...todo, { id: Date.now(), text: name, done: false }]),
      setname("");
  };
  const d = day.toLocaleDateString("en-US", { weekday: "long" });
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const ref = useRef(null);

  return (
    <div className="p-3 min-h-screen bg-[url('https://png.pngtree.com/thumb_back/fh260/background/20240522/pngtree-abstract-blurred-gradient-background-in-bright-rainbow-colors-colorful-rainbow-gradient-image_15684346.jpg')] bg-no-repeat bg-cover w-full ">
      <div className="max-w-2xl mx-auto  bg-linear-to-bl bg-[url('https://t3.ftcdn.net/jpg/04/11/46/12/360_F_411461244_SLQVFbk9E7iBpc9yp3uIFuLjNzzhLnEe.jpg')] shadow-[0_0_10px_black]  rounded-2xl p-5">
        <div className="text-4xl font-bold text-center mb-3 ">
          ToDo List React
        </div>
        <div className=" flex justify-between mb-20">
          <div className="bg-linear-to-r font-semibold   from-green-600   rounded-bl-2xl rounded-tr-2xl p-1 text-2xl">
            {d}
          </div>
          <div className="bg-linear-to-r  font-semibold content-center p-1 to-green-600   rounded-br-2xl rounded-tl-2xl">
            {date.toLocaleDateString()}
          </div>
        </div>
        <div className="flex gap-3 mx-auto justify-center mb-10">
          <input
            value={name}
            onChange={change}
            placeholder="Enter tasks here.."
            className="border-[3px] focus:shadow-[0_0_10px_green]  bg-linear-to-r via-[#0B0014] from-[#870000] shadow-[0_0_10px_red]  to-[#784600] outline-none hover:rounded-br-2xl focus:border-green-400 hover:scale-[1.03] duration-300 text-white rounded-[5px] p-2.5 w-[60%] border-red-400"
            type="text"
            onKeyDown={blank}
          />
          <button
            onClick={blankbtn}
            className=" hover:rounded-br-2xl shadow-[0_0_10px_black] hover:scale-105 bg-linear-to-r from-pink-950 to-black duration-300 text-white hover:font-bold w-[10%] rounded-[5px]"
          >
            ADD
          </button>
        </div>

        <div className="space-y-2">
          {todo.length === 0 ? (
            <div className="text-center text-3xl p-5  font-extrabold">
              No Tasks Yet...
            </div>
          ) : (
            todo.map((to) => (
              <div
                key={to.id}
                className={`hover:scale-101 shadow-[0_0_5px_white_inset] duration-300  flex rounded-2xl px-2 justify-between 
            backdrop-blur-3xl`}
              >
                <div className="ml-1 content-center ">
                  <input
                    className="  h-5 w-5   cursor-pointer 
                   shadow-[0_0_10px_red]"
                    type="checkbox"
                    onChange={() => toggle(to.id)}
                  />
                </div>
                <div
                  className={` ${
                    to.done ? "line-through text-gray-300" : "text-white"
                  } wrap-break-word 
                pl-2 text-2xl rounded-2xl w-10/12  h-fit p-3.5 `}
                >
                  {to.text}
                </div>
                <div className="flex flex-col justify-between p-2 ">
                  <button
                    className=""
                    onClick={() => {
                      edit(to.id);
                    }}
                  >
                    <FaPencil className="cursor-pointer text-white" />
                  </button>
                  <button
                    className="ml-2 cursor-pointer"
                    onClick={() => {
                      del(to.id);
                    }}
                  >
                    <FaTrash
                      className="text-red-500 
                      "
                    />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;

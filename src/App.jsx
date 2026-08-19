import { useEffect, useState, useCallback,useRef } from "react";
import "./App.css";

function App() {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(8);
  const [numberAllow, setNumberAllow] = useState(false);
  const [charAllow, setCharAllow] = useState(false);
  const generatePassword = () => { };
  const passwordref = useRef(null);
  const genpassword = useCallback(() => {
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    let s1 = "0123456789";
    let s2 = "!@#$%&*()_+-=[]|,./?><";
    if (numberAllow) str += s1;
    if (charAllow) str += s2;
    let pass = "";
    for (let i = 0; i < length; i++) {
      const index = Math.floor(Math.random() * str.length);
      pass += str[index];
    }
    setPassword(pass);
    console.log(pass);
  }, [length, numberAllow, charAllow]);
  useEffect(() => {
    genpassword();
  }, [length, numberAllow, charAllow]);
  return (
    <div className="flex mx-auto items-center flex-col h-screen bg-gray-900">
      <h1 className="text-white rounded-2xl text-3xl font-bold p-2 mt-4 mb-4">
        Password Generator
      </h1>
      <div className="grid grid-cols-3  gap-4 w-fit">
        <div className="col-span-3 flex justify-center items-center">
          <input
            type="text"
            value={password}
            min="6"
            max="20"
            className="bg-white rounded-l-sm outline-1 py-0.75 flex-1 placeholder:text-center px-4"
            placeholder="Password"
            readOnly
            ref={passwordref}
          />
          <button
            className="text-sm bg-emerald-900 outline-1 py-1 px-4 rounded-r-sm text-white"
            onClick={() => {
              navigator.clipboard.writeText(password);
              passwordref.current.select();
              // alert("Copied!");
            }}
          >
            Copy
          </button>
        </div>
        <div className="flex items-center justify-end gap-x-1 ">
          <input
            className="cursor-pointer"
            value={length}
            type="range"
            min="6"
            max="20"
            onChange={(e) => {
              setLength(parseInt(e.target.value));
            }}
            id="length"
          />
          <label htmlFor="length" className="text-white">
            Length:{length}
          </label>
        </div>
        <div className="flex justify-center items-center gap-1">
          <input
            className="cursor-pointer"
            type="checkbox"
            checked={numberAllow}
            onChange={(e) => setNumberAllow(e.target.checked)}
            id="number"
          />
          <label htmlFor="number" className="text-white">
            Numbers
          </label>
        </div>
        <div className="flex items-center gap-1">
          <input
            className="cursor-pointer"
            type="checkbox"
            checked={charAllow}
            onChange={(e) => setCharAllow(e.target.checked)}
            id="character"
          />
          <label htmlFor="character" className="text-white">
            Characters
          </label>
        </div>
      </div>
    </div>
  );
}

export default App;

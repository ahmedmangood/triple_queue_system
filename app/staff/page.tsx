import React from "react";

const Staff = () => {
  return (
    <div className="flex flex-col items-center mt-10 gap-10">
      <h1>Staff for service test</h1>
      <div>
        <span>Current Customer </span>
        <span className="text-4xl font-bold">A123</span>
      </div>

      <div>
        <form>
          <input
            className="bg-gray-200 p-2 text-xl rounded-md"
            type="text"
            placeholder="Enter customer number"
          />
        </form>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <button className="bg-gray-200 p-2 text-xl">1</button>
        <button className="bg-gray-200 p-2 text-xl">2</button>
        <button className="bg-gray-200 p-2 text-xl">3</button>
        <button className="bg-gray-200 p-2 text-xl">4</button>
        <button className="bg-gray-200 p-2 text-xl">5</button>
        <button className="bg-gray-200 p-2 text-xl">6</button>
        <button className="bg-gray-200 p-2 text-xl">7</button>
        <button className="bg-gray-200 p-2 text-xl">8</button>
        <button className="bg-gray-200 p-2 text-xl">9</button>
        <button className="bg-gray-200 p-2 text-xl">0</button>
        <button className="bg-gray-200 p-2 text-xl">Clear</button>
        <button className="bg-gray-200 p-2 text-xl">Enter</button>
      </div>
      <div className="flex gap-4">
        <button className="bg-black text-white p-2 cursor-pointer">Next</button>
        <button className="bg-black text-white p-2 cursor-pointer">
          Recall
        </button>
        <button className="bg-black text-white p-2 cursor-pointer">Hold</button>
        <button className="bg-black text-white p-2 cursor-pointer">
          Transfer
        </button>
        <button className="bg-black text-white p-2 cursor-pointer">End</button>
      </div>
      <div>
        <span>Waiting Customers </span>
        <span className="text-4xl font-bold">5</span>
      </div>
      <div>next customer is: A125</div>
    </div>
  );
};

export default Staff;

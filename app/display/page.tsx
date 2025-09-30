const Display = () => {
  return (
    <main className="text-center mt-10 flex flex-col gap-10 h-screen w-screen">
      <h1
        className="text-6xl font-bold "
        style={{
          letterSpacing: "0.5em",
        }}
      >
        Service Name
      </h1>
      <div className="flex flex-col gap-10 mt-28 border-4 border-black p-10 w-fit self-center border-dashed">
        <span
          className="text-6xl"
          style={{
            letterSpacing: "0.5em",
          }}
        >
          Current Customer
        </span>
        <h2 className="text-[180px] font-bold">A123</h2>
      </div>
    </main>
  );
};

export default Display;

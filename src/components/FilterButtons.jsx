function FilterButtons({ filter, setFilter }) {
  return (
    <div style={{ margin: "20px 0" }}>
      <button onClick={() => setFilter("all")}>
        All
      </button>

      <button
        onClick={() => setFilter("active")}
        style={{ marginLeft: "10px" }}
      >
        Active
      </button>

      <button
        onClick={() => setFilter("completed")}
        style={{ marginLeft: "10px" }}
      >
        Completed
      </button>
    </div>
  );
}

export default FilterButtons;
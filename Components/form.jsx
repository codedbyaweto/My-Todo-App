import React from "react";
export default function Form({ addTodo }) {
  const [inputValue, setInputValue] = React.useState("");

  function handleChange(event) {
    setInputValue(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!inputValue.trim()) return;

    addTodo(inputValue);
    setInputValue("");
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Add a new todo"
        value={inputValue}
        onChange={handleChange}
      />
      <button>Add</button>
    </form>
    
  );
}

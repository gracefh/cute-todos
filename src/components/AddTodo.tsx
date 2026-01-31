import { useState, useCallback, type ChangeEvent } from "react";

interface AddTodoProps {
  onAdd: (text: string) => void;
}

export function AddTodo({ onAdd }: AddTodoProps) {
  const [text, setText] = useState("");

  const handleSubmit = useCallback(
    (e: React.SubmitEvent) => {
      e.preventDefault();
      onAdd(text);
      setText("");
    },
    [setText, onAdd, text],
  );

  const onInputChange = useCallback(
    (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
      setText(e.target.value);
    },
    [setText],
  );

  return (
    <form className="add-todo-form" onSubmit={handleSubmit}>
      <input
        className="add-todo-input"
        type="text"
        value={text}
        onChange={onInputChange}
        placeholder="what needs to be done?"
      />
      <button className="add-todo-button" type="submit">
        Add
      </button>
    </form>
  );
}

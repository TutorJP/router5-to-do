import {useState } from 'react';
import { useHistory } from 'react-router-dom';//remplaza a useNavigate
import './TodoForm.css';


function TodoForm(props) {
  const history = useHistory();//remplaza el uso de useNavigate
  const [newTodoValue, setNewTodoValue] = useState(props.defaultTodoText||'');

  const onChange = (event) => {
    setNewTodoValue(event.target.value);
  };
  const onCancel = () => {
    history.push('/');//remplaza el uso de useNavigate
  };
  const onSubmit = (event) => {
    event.preventDefault();
    props.submitEvent(newTodoValue);
    history.push('/');//remplaza el uso de useNavigate
  };

  return (
    <form onSubmit={onSubmit}>
      <label>{props.label}</label>
      <textarea
        value={newTodoValue}
        onChange={onChange}
        placeholder="Cortar la cebolla para el almuerzo"
      />
      <div className="TodoForm-buttonContainer">
        <button
          type="button"
          className="TodoForm-button TodoForm-button--cancel"
          onClick={onCancel}
          >
          Cancelar
        </button>
        <button
          type="submit"
          className="TodoForm-button TodoForm-button--add"
        >
          {props.submitText}
        </button>
      </div>
    </form>
  );
}

export { TodoForm };
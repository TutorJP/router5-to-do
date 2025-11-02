import React from 'react';
import { useEffect } from 'react';
import { useHistory, useLocation } from 'react-router-dom';//useHistory remplaza a useNavigate y useLocation remplaza a useSearchParams
import { useTodos } from '../useTodos';
import { TodoHeader } from '../../ui/TodoHeader';
import { TodoCounter } from '../../ui/TodoCounter';
import { TodoSearch } from '../../ui/TodoSearch';
import { TodoList } from '../../ui/TodoList';
import { TodoItem } from '../../ui/TodoItem';
import { TodosError } from '../../ui/TodosError';
import { TodosLoading } from '../../ui/TodosLoading';
import { EmptyTodos } from '../../ui/EmptyTodos';
import { CreateTodoButton } from '../../ui/CreateTodoButton';
import { ChangeAlert } from '../../ui/ChangeAlert';

function HomePage() {
  const history = useHistory(); //history remplaza a navigate y useHistory remplaza a useNavigate
  const { state, stateUpdaters } = useTodos();
  const location = useLocation(); //remplaza una de las dos constantes definidas con useSearchParams 
  const query = new URLSearchParams(location.search); //remplaza una de las dos constantes definidas con useSearchParams
  const searchParam = query.get("search") || ""; //remplaza una de las dos constantes definidas con useSearchParams
  

  const {
    error,
    loading,
    searchedTodos,
    totalTodos,
    completedTodos,
    searchValue,
  } = state;

  const { //  se movió esta desestructuración que contiene setSearchValue antes del useEffect que la utiliza en su interior
    completeTodo,
    deleteTodo,
    setSearchValue,
    sincronizeTodos,
  } = stateUpdaters;

  useEffect(() => {
    if (searchParam !== searchValue) {
      setSearchValue(searchParam);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParam]);

  const updateSearchValue = (value) => { //replanteada manualmente con history.push() por la inexistencia de setSearchParams 
    const newUrl = value ? `?search=${value}` : "";
    history.push({
      pathname: location.pathname,
      search: newUrl,
    });
    setSearchValue(value);
  };


  
  return (
    <>
      <TodoHeader loading={loading}>
        <TodoCounter
          totalTodos={totalTodos}
          completedTodos={completedTodos}
        />
        <TodoSearch
          searchValue={searchValue}
          setSearchValue={updateSearchValue}
        />
      </TodoHeader>

      <TodoList
        error={error}
        loading={loading}
        totalTodos={totalTodos}
        searchedTodos={searchedTodos}
        searchText={searchValue}
        onError={() => <TodosError />}
        onLoading={() => <TodosLoading />}
        onEmptyTodos={() => <EmptyTodos />}
        onEmptySearchResults={
          (searchText) => <p>No hay resultados para {searchText}</p>
        }
      >
        {todo => (
          <TodoItem
            key={todo.id}
            text={todo.text}
            completed={todo.completed}
            onEdit={()=>history.push({pathname:'/edit/' + todo.id,state:{todo}})}//cambia por el uso de useHistory en lugar de useNagigate
            onComplete={() => completeTodo(todo.id)}
            onDelete={() => deleteTodo(todo.id)}
          />
        )}
      </TodoList>

      <CreateTodoButton
        onClick={()=>history.push('/new')}//cambia por el uso de useHistory en lugar de useNagigate
      />

      <ChangeAlert
        sincronize={sincronizeTodos}
      />
    </>
  );
}

export {HomePage};
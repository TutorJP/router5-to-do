import React from 'react';
import { HashRouter, Route, Switch } from 'react-router-dom'; // Se remplaza Routes por Switch
import {HomePage} from './home/HomePage';
import {NewTodoPage} from './new/NewTodoPage';
import { EditTodoPage } from './edit/EditTodoPage';

function App() {
  return (
    <HashRouter >
      <Switch> 
        <Route exact path='/' component={HomePage}/>
        <Route path='/new' component={NewTodoPage}/>
        <Route path='/edit/:id' component={EditTodoPage}/>
        <Route path='*' render={()=><p>Not Found</p>}/>
      </Switch>
    </HashRouter>
  );
}

export default App;
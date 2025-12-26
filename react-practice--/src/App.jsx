import React from 'react';
import Counter from './components/Day1_counter';
import {useState} from 'react';

function App(){
  return(
    <div className='App'>
    <h1>React practice -Day 1</h1>
    <p>Counter implementation using useState</p>
    <Counter/>
    </div>
  );
}

export default App;
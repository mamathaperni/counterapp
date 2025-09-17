import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import ScoreCard from './components/ScoreCard/ScoreCard';
import ScoreCardOperations from './components/ScoreCardOperations/ScoreCardOperations';





function App() {
  const [score,scorefun]= useState(10);
  console.log('app component rendering' ,score);



  function incrementCounter(value){
    console.log("i am incrementing");
 let update=score+value;
scorefun(update);
    console.log("updated score is ",update); 

  }
  return (

   
     < div>  
      <ScoreCard score={score}/>
      <ScoreCardOperations incrementscore={incrementCounter}/>
 
  </div>
  );
}
export default App;

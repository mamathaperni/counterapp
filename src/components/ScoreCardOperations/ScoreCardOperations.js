import './ScoreCardOperations.css';
function ScoreCardOperations(props){
    const{incrementscore}=props;


    //   function incrementByone(){
    //     incrementscore(1);
    // }
    // function incrementByFive(){
    //     incrementscore(5);
    // }
    return( 
         <div className='flex-container '>
   <button className='increment-btn 'onClick={  ()=>{

        incrementscore(1);
    }}>+1</button>
      <button className='increment-btn 'onClick={   function incrementByFive(){
        incrementscore(5);
    }}>+5</button>
  </div>
    );
}
export default ScoreCardOperations
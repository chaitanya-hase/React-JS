import Card from './components/Card'
import navbar from './components/navbar';


const App=()=>{
  
  return(
    <div>
    <div className='card'>
      
      <h1>hello world</h1>
      
      <p>hii hello this is welcome page</p>
    </div>
    {Card()}
    {navbar()}
    </div>
  )
  
}
export default App;
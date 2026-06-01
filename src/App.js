// 1. import Statements if we need to add the import statements 
import './App.css'; 

import PortfolioCard from './components/PortfolioCard';

//2. Components function (always need to start with the capital letter)
function App(){

    //3. javascript logic we need to understand 

    
    //4.return jsx (the Ui)

    return(
      <div className="App">
        <PortfolioCard/>
      </div>
    );
}

// 5.Export so  other files can use it 

export default App;
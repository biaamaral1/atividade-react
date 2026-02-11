import {AlunoCard} from "./compactos/AlunoCard/AlunoCard";
import './App.css'

function App() { 

  return (
    <>
      <AlunoCard
      nome= "Bia Amaral"
      idade={16}
      curso="desenvolvimento de sistemas"
      />
    </>
  )
}

export default App
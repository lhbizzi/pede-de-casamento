import "./App.css";
import FotoRubrica from "./pages/fotoRubrica/FotoRubrica";
import TimeCounter from "./pages/timeCounter/TimeCounter";
import Casal from "./pages/casal/Casal";
import Cerimonia from "./pages/cerimonia/Cerimonia";
import DressCode from "./pages/dressCode/DressCode";
import ListaPresentes from "./components/ListaPresentes";

function App() {
  return (
    <>
      <FotoRubrica />
      <TimeCounter />
      <Casal />
      <Cerimonia />
      <DressCode />
      <ListaPresentes />
    </>
  );
}

export default App;

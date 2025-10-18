import './App.css';
import Sidebar from './componets/sidebar';
import Menu from './componets/menu';


function App() {
  return (
    <div className="layout-principal">
      <Sidebar />
      <main className="contenido-principal">
        <Menu />
      </main>
    </div>
  );
}

export default App;

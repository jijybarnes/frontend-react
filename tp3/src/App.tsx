import { Tableau } from './components/Tableau';
import { Column } from './types';
import { ThemeProvider } from './context/ThemeContext';
import ThemeToggle from './components/ThemeToggle';

function App() {
  // Configuration pour les utilisateurs
  const userColumns: Column[] = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Nom Complet' },
    { key: 'email', label: 'Courriel' },
  ];

  const users = [
    { id: 1, name: 'Alice', email: 'alice@test.com' },
    { id: 2, name: 'Bob', email: 'bob@test.com' },
  ];

  // Configuration pour un tout autre type de données (ex: Produits)
  const productColumns: Column[] = [
    { key: 'ref', label: 'Référence' },
    { key: 'price', label: 'Prix HT' },
  ];

  const products = [
    { ref: 'P-001', price: '10€', description: 'Invisible dans le tableau' },
    { ref: 'P-002', price: '25€' },
  ];

  const progLang = [
    { name: 'TypeScript', type: 'Interpreted'},
    { name: 'C++', type: 'Compiled' },
    { name: 'Python', type: 'Interpreted' },
    { name: 'Rust', type: 'Compiled' },
    { name: 'Java', type: 'Compiled (JIT)' },
  { name: 'JavaScript', type: 'Interpreted' },

  ]


  return (
    <div>
      <ThemeProvider>
      <div className="App">
        <h1>Dark Mode Toggle with Context API</h1>
        <ThemeToggle />
      </div>
    </ThemeProvider>
      <h1>Tableau des Utilisateurs</h1>
      <Tableau data={users} columns={userColumns} />

      <hr />

      <h1>Tableau des Produits</h1>
      <Tableau data={products} columns={productColumns} />
      <hr />
      
      <h1>Langages de Programmation</h1>
      <Tableau data={progLang} columns={[{ key: 'name', label: 'Nom' }, { key: 'type', label: 'Type' }]} />
    </div>
  );
}

export default App;
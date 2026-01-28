import Header from './components/Header';
import Greeting from './components/Greeting';
import Card from './components/Card';
import Button from './components/Button';

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <Header />
      
      <Greeting name="Alice" />
      <Greeting name="Développeur" />

      <Card>
        <h2>Titre de la carte</h2>
        <p>Ceci est le contenu enfant de la carte.</p>
        <img src="https://via.placeholder.com/150" alt="Exemple" />
      </Card>

      <div style={{ marginTop: '20px' }}>
        <Button>Primary</Button>
        <Button color="red">Danger</Button>
      </div>
    </div>
  );
}

export default App;
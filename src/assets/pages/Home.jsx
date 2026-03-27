import Form from '../components/Form';
import Card from '../components/Card';
import '../styles/Home.css';

function Home() {
  return (
    <main className="home-container">
      <section className="form-wrapper">
        <Form />
      </section>

      <section className="card-wrapper">
        <Card />
      </section>
    </main>
  );
}

export default Home;
import './index.css';
import Header from './Header';
import Footer from './Footer';
function App() {
  return(
  <>
    <Header/>
    <h1 style={{color: 'blue', textAlign: 'center'}}>Hello, React</h1>
    <div className="container">This is div container</div>
    <h2>This is heading2</h2>
    <Footer/>
  </>
  );
}

export default App;
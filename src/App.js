import './App.css';


function SayHello() {
  return (
    <div>
      <h1>hello from ahmed</h1>
      <h2>Welcome</h2>
      <p>i love react</p>
    </div>
  )
}


function App() {
  return (
    <div className="App">
      <h1>Hello world</h1>
      <h2>Anas</h2>
      <SayHello />
    </div>
  );
}

export default App;

import { Component } from 'react';

// Contrat vide pour Props
interface CounterProps {}

// Contrat State: 'count' est un nombre
interface CounterState {
  count: number;
}

// Classe avec types Props et State
class Counter extends Component<CounterProps, CounterState> {
  // Mémoire (State) initiale
  state: CounterState = {
    count: 0
  };

  // Ajoute +1
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div style={{ marginTop: '10px' }}>
        <p>Count : {this.state.count}</p>
        <button onClick={this.increment} style={{ padding: '8px 16px', cursor: 'pointer' }}>Increment</button>
      </div>
    );
  }
}

export default Counter;

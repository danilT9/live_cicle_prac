import React, { Component } from 'react';
import { Modal } from './components/Modal.js';
import './App.css'

class App extends Component {
  state = {
    isOpen: false,
  }

  changeModalState = () => {
    this.setState(() => ({
      isOpen: !this.state.isOpen
    }));
  };

  modalClose = () => {
    this.setState(() => ({
      isOpen: false
    }));
  };

  render() {
    return (
      <div className='app'>
        <button onClick={this.changeModalState}>Open modal</button>
        {this.state.isOpen && <Modal isOpen={this.state.isOpen} onClose={this.modalClose}/>}
      </div>
    );
  };
}

export default App;

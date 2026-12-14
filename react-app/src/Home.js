import React, { Component } from 'react';
import AppNavbar from './Navbar';
import { Link } from 'react-router-dom';
import { Button, Container } from 'reactstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

class Home extends Component {
  render() {
    return (
      <div>
        <AppNavbar />
        <Container className="text-center">
          <h1 className="my-4">Inventory Home</h1>
          <Button color="primary" tag={Link} to="/inventories">
            Manage Inventory List
          </Button>
        </Container>
      </div>
    );
  }
}

export default Home;

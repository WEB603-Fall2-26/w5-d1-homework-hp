import React, { Component } from 'react';
import { Button, ButtonGroup, Container, Table } from 'reactstrap';
import AppNavbar from './Navbar';
import { Link } from 'react-router-dom';

class InventoryList extends Component {
  constructor(props) {
    super(props);
    this.state = { inventories: [], isLoading: true };
  }

  componentDidMount() {
    this.setState({ isLoading: true });
    fetch('/api/inventories')
      .then((response) => response.json())
      .then((data) => this.setState({ inventories: data, isLoading: false }))
      .catch(() => this.setState({ isLoading: false }));
  }

  remove = async (id) => {
    await fetch(`/api/inventory/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const updated = this.state.inventories.filter((i) => i._id !== id);
    this.setState({ inventories: updated });
  };

  render() {
    const { inventories, isLoading } = this.state;

    if (isLoading) {
      return (
        <div>
          <AppNavbar />
          <Container>
            <p>Loading...</p>
          </Container>
        </div>
      );
    }

    const inventoryList = inventories.map((inventory) => (
      <tr key={inventory._id}>
        <td>{inventory.prodname}</td>
        <td>{inventory.qty}</td>
        <td>{inventory.price}</td>
        <td>{inventory.status}</td>
        <td>
          <ButtonGroup>
            <Button size="sm" color="primary" tag={Link} to={`/inventory/${inventory._id}`}>
              Edit
            </Button>
            <Button size="sm" color="danger" onClick={() => this.remove(inventory._id)}>
              Delete
            </Button>
          </ButtonGroup>
        </td>
      </tr>
    ));

    return (
      <div>
        <AppNavbar />
        <Container>
          <div className="float-right">
            <Button color="success" tag={Link} to="/inventory/new">
              Add Inventory
            </Button>
          </div>
          <h3>Inventory List</h3>
          <Table className="mt-4">
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>{inventoryList}</tbody>
          </Table>
        </Container>
      </div>
    );
  }
}

export default InventoryList;

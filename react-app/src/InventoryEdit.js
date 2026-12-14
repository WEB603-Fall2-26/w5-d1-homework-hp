import React, { useState, useEffect } from 'react';
import AppNavbar from './Navbar';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Container, Form, FormGroup, Label, Input } from 'reactstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

const InventoryEdit = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const emptyInventory = { _id: '', prodname: '', qty: '', price: '', status: '' };
  const [inventory, setInventory] = useState(emptyInventory);

  useEffect(() => {
    if (id && id !== 'new') {
      fetch(`/api/inventory/${id}`)
        .then((response) => response.json())
        .then((data) => setInventory(data))
        .catch((err) => console.error(err));
    }
  }, [id]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setInventory({ ...inventory, [name]: value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const method = inventory._id ? 'PUT' : 'POST';
    const url = inventory._id ? '/api/inventory' : '/api/inventory';
    const body = inventory._id
      ? { id: inventory._id, prodname: inventory.prodname, qty: inventory.qty, price: inventory.price, status: inventory.status }
      : { prodname: inventory.prodname, qty: inventory.qty, price: inventory.price, status: inventory.status };

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    navigate('/inventories');
  };

  return (
    <div>
      <AppNavbar />
      <Container>
        <h2 className="my-4">{id && id !== 'new' ? 'Edit Inventory' : 'Add Inventory'}</h2>
        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <Label for="prodname">Product Name</Label>
            <Input type="text" name="prodname" id="prodname" value={inventory.prodname || ''} onChange={handleChange} />
          </FormGroup>
          <FormGroup>
            <Label for="qty">Quantity</Label>
            <Input type="number" name="qty" id="qty" value={inventory.qty || ''} onChange={handleChange} />
          </FormGroup>
          <FormGroup>
            <Label for="price">Price</Label>
            <Input type="number" name="price" id="price" value={inventory.price || ''} onChange={handleChange} step="0.01" />
          </FormGroup>
          <FormGroup>
            <Label for="status">Status</Label>
            <Input type="text" name="status" id="status" value={inventory.status || ''} onChange={handleChange} />
          </FormGroup>
          <FormGroup>
            <Button color="primary" type="submit">Save</Button>{' '}
            <Button color="secondary" onClick={() => navigate('/inventories')}>Cancel</Button>
          </FormGroup>
        </Form>
      </Container>
    </div>
  );
};

export default InventoryEdit;

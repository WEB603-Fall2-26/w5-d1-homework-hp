const express = require('express');
const {
  createInventory,
  getInventory,
  inventories,
  updateInventory,
  deleteInventory,
} = require('../controllers/inventory.controller');

const router = express.Router();

router.post('/api/inventory', createInventory);
router.get('/api/inventory/:id', getInventory);
router.get('/api/inventories', inventories);
router.put('/api/inventory', updateInventory);
router.delete('/api/inventory/:id', deleteInventory);

module.exports = router;

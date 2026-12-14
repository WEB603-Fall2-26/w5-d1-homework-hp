const Inventory = require('../models/inventory.model');

exports.createInventory = async (req, res) => {
  try {
    const { prodname, qty, price, status } = req.body;
    const newInventory = new Inventory({
      prodname,
      qty,
      price,
      status,
    });

    const savedInventory = await newInventory.save();
    res.status(201).json(savedInventory);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getInventory = async (req, res) => {
  try {
    const inventory = await Inventory.findById(req.params.id);

    if (!inventory) {
      return res.status(404).json({ message: 'Inventory not found' });
    }

    res.json(inventory);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.inventories = async (req, res) => {
  try {
    const inventoryList = await Inventory.find();
    res.json(inventoryList);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.updateInventory = async (req, res) => {
  try {
    const { id, prodname, qty, price, status } = req.body;
    const updatedInventory = await Inventory.findByIdAndUpdate(
      id,
      { prodname, qty, price, status },
      { new: true }
    );

    if (!updatedInventory) {
      return res.status(404).json({ message: 'Inventory not found' });
    }

    res.json(updatedInventory);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteInventory = async (req, res) => {
  try {
    const deletedInventory = await Inventory.findByIdAndDelete(req.params.id);

    if (!deletedInventory) {
      return res.status(404).json({ message: 'Inventory not found' });
    }

    res.json({ message: 'Inventory deleted successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

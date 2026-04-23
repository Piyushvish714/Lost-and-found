const express = require('express');
const router = express.Router();
const { addItem, getItems, getItemById, updateItem, deleteItem, searchItems } = require('../controllers/itemController');
const { protect } = require('../middleware/auth');

router.route('/search').get(searchItems);
router.route('/').post(protect, addItem).get(getItems);
router.route('/:id').get(getItemById).put(protect, updateItem).delete(protect, deleteItem);

module.exports = router;

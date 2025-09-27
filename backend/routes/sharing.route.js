import express from 'express';
import {
  createSharing,
  deleteSharing,
  getSharing,
  getSharings,
  updateSharing,
} from '../controllers/sharing.controller.js';

const router = express.Router();

router.get('/', getSharings);
router.get('/:id', getSharing);
router.post('/', createSharing);
router.put('/:id', updateSharing);
router.delete('/:id', deleteSharing);

export default router;

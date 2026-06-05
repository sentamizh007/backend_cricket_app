import express from 'express';
import { startInnings, addDelivery, getInnings, undoLastDelivery } from '../controllers/scoringController';
import { protect, authorize } from '../middleware/auth';

const router = express.Router();

router.post('/innings', protect, authorize('Admin', 'Organizer', 'Scorer'), startInnings);
router.get('/innings/:id', getInnings);
router.post('/innings/:id/delivery', protect, authorize('Admin', 'Organizer', 'Scorer'), addDelivery);
router.delete('/innings/:id/delivery/last', protect, authorize('Admin', 'Organizer', 'Scorer'), undoLastDelivery);

export default router;

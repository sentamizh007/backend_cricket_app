import express from 'express';
import { startInnings, addDelivery } from '../controllers/scoringController';
import { protect, authorize } from '../middleware/auth';

const router = express.Router();

router.post('/innings', protect, authorize('Admin', 'Organizer', 'Scorer'), startInnings);
router.post('/innings/:id/delivery', protect, authorize('Admin', 'Organizer', 'Scorer'), addDelivery);

export default router;

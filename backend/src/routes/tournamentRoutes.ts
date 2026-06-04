import express from 'express';
import { getTournaments, getTournament, createTournament, updateTournament, deleteTournament } from '../controllers/tournamentController';
import { protect, authorize } from '../middleware/auth';
import { body } from 'express-validator';
import { validateRequest } from '../middleware/validateRequest';

const router = express.Router();

router.route('/')
  .get(getTournaments)
  .post(
    protect,
    authorize('Admin', 'Organizer'),
    [
      body('name', 'Tournament name is required').not().isEmpty(),
      body('format', 'Valid format is required').isIn(['League', 'Knockout', 'Round Robin'])
    ],
    validateRequest,
    createTournament
  );

router.route('/:id')
  .get(getTournament)
  .put(protect, authorize('Admin', 'Organizer'), updateTournament)
  .delete(protect, authorize('Admin'), deleteTournament);

export default router;

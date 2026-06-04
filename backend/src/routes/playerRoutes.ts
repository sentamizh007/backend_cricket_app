import express from 'express';
import { getPlayers, getPlayer, createPlayer, updatePlayer, deletePlayer } from '../controllers/playerController';
import { protect, authorize } from '../middleware/auth';
import { body } from 'express-validator';
import { validateRequest } from '../middleware/validateRequest';

const router = express.Router();

router.route('/')
  .get(getPlayers)
  .post(
    protect,
    authorize('Admin', 'Organizer'),
    [
      body('name', 'Player name is required').not().isEmpty(),
      body('role', 'Valid role is required').isIn(['Batsman', 'Bowler', 'All-Rounder', 'Wicket-Keeper'])
    ],
    validateRequest,
    createPlayer
  );

router.route('/:id')
  .get(getPlayer)
  .put(protect, authorize('Admin', 'Organizer'), updatePlayer)
  .delete(protect, authorize('Admin', 'Organizer'), deletePlayer);

export default router;

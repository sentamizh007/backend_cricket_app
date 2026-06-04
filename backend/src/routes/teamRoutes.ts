import express from 'express';
import { getTeams, getTeam, createTeam, updateTeam, deleteTeam } from '../controllers/teamController';
import { protect, authorize } from '../middleware/auth';
import { body } from 'express-validator';
import { validateRequest } from '../middleware/validateRequest';

const router = express.Router();

router.route('/')
  .get(getTeams)
  .post(
    protect,
    authorize('Admin', 'Organizer'),
    [
      body('teamName', 'Team name is required').not().isEmpty()
    ],
    validateRequest,
    createTeam
  );

router.route('/:id')
  .get(getTeam)
  .put(protect, authorize('Admin', 'Organizer'), updateTeam)
  .delete(protect, authorize('Admin'), deleteTeam);

export default router;

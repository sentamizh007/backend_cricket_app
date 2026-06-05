import express from 'express';
import { getMatches, getMatch, createMatch, updateMatch, deleteMatch, getLiveMatches, getUpcomingMatches, getCompletedMatches } from '../controllers/matchController';
import { protect, authorize } from '../middleware/auth';
import { body } from 'express-validator';
import { validateRequest } from '../middleware/validateRequest';

const router = express.Router();

router.get('/live', getLiveMatches);
router.get('/upcoming', getUpcomingMatches);
router.get('/completed', getCompletedMatches);

router.route('/')
  .get(getMatches)
  .post(
    protect,
    authorize('Admin', 'Organizer'),
    [
      body('teamA', 'Team A is required').not().isEmpty(),
      body('teamB', 'Team B is required').not().isEmpty(),
      body('venue', 'Venue is required').not().isEmpty(),
      body('overs', 'Overs are required').isNumeric()
    ],
    validateRequest,
    createMatch
  );

router.route('/:id')
  .get(getMatch)
  .put(protect, authorize('Admin', 'Organizer', 'Scorer'), updateMatch)
  .delete(protect, authorize('Admin'), deleteMatch);

export default router;

import { Request, Response } from 'express';
import Innings from '../models/Innings';
import Match from '../models/Match';
import { ScoringService } from '../services/ScoringService';

// @desc    Start a new innings
// @route   POST /api/scoring/innings
// @access  Private (Scorer)
export const startInnings = async (req: Request, res: Response) => {
  try {
    const { match, battingTeam, bowlingTeam } = req.body;
    
    const innings = await Innings.create({
      match,
      battingTeam,
      bowlingTeam
    });

    await Match.findByIdAndUpdate(match, { $push: { innings: innings._id }, status: 'Live' });

    res.status(201).json({ success: true, data: innings });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Add a delivery
// @route   POST /api/scoring/innings/:id/delivery
// @access  Private (Scorer)
export const addDelivery = async (req: Request, res: Response) => {
  try {
    const inningsId = req.params['id'] as string;
    const deliveryData = req.body;
    const io = req.app.get('socketio');

    const updatedInnings = await ScoringService.addDelivery(inningsId, deliveryData, io);

    res.status(200).json({ success: true, data: updatedInnings });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getInnings = async (req: Request, res: Response) => {
  try {
    const innings = await Innings.findById(req.params.id)
      .populate('battingTeam bowlingTeam', 'teamName')
      .populate({
        path: 'overs.deliveries.bowler overs.deliveries.batsman overs.deliveries.nonStriker',
        select: 'name'
      });
    if (!innings) return res.status(404).json({ success: false, message: 'Innings not found' });
    res.status(200).json({ success: true, data: innings });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const undoLastDelivery = async (req: Request, res: Response) => {
  try {
    const inningsId = req.params['id'] as string;
    const io = req.app.get('socketio');
    
    const updatedInnings = await ScoringService.undoLastDelivery(inningsId, io);
    res.status(200).json({ success: true, data: updatedInnings });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

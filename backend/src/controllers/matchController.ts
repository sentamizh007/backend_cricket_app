import { Request, Response } from 'express';
import Match from '../models/Match';
import Innings from '../models/Innings';

export const getMatches = async (req: Request, res: Response) => {
  try {
    const matches = await Match.find()
      .populate('teamA teamB', 'teamName')
      .populate('tournament', 'name');
    res.status(200).json({ success: true, count: matches.length, data: matches });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getLiveMatches = async (req: Request, res: Response) => {
  try {
    const matches = await Match.find({ status: 'Live' })
      .populate('teamA teamB', 'teamName')
      .populate('tournament', 'name');
    res.status(200).json({ success: true, count: matches.length, data: matches });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getUpcomingMatches = async (req: Request, res: Response) => {
  try {
    const matches = await Match.find({ status: 'Upcoming' })
      .populate('teamA teamB', 'teamName')
      .populate('tournament', 'name');
    res.status(200).json({ success: true, count: matches.length, data: matches });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getCompletedMatches = async (req: Request, res: Response) => {
  try {
    const matches = await Match.find({ status: 'Completed' })
      .populate('teamA teamB', 'teamName')
      .populate('tournament', 'name');
    res.status(200).json({ success: true, count: matches.length, data: matches });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getMatch = async (req: Request, res: Response) => {
  try {
    const match = await Match.findById(req.params.id)
      .populate('teamA teamB tossWinner battingFirst', 'teamName')
      .populate({
        path: 'innings',
        populate: {
          path: 'overs.deliveries.bowler overs.deliveries.batsman overs.deliveries.nonStriker',
          select: 'name'
        }
      });
    if (!match) return res.status(404).json({ success: false, message: 'Match not found' });
    res.status(200).json({ success: true, data: match });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createMatch = async (req: Request, res: Response) => {
  try {
    const match = await Match.create(req.body);
    // Also broadcast new match event via socket
    const io = req.app.get('socketio');
    if (io) io.emit('match:new', match);

    res.status(201).json({ success: true, data: match });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateMatch = async (req: Request, res: Response) => {
  try {
    const match = await Match.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!match) return res.status(404).json({ success: false, message: 'Match not found' });

    // Emit match status update
    const io = req.app.get('socketio');
    if (io) io.to(match._id.toString()).emit('match:update', match);

    res.status(200).json({ success: true, data: match });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteMatch = async (req: Request, res: Response) => {
  try {
    const match = await Match.findByIdAndDelete(req.params.id);
    if (!match) return res.status(404).json({ success: false, message: 'Match not found' });

    // Delete associated innings as well
    await Innings.deleteMany({ match: req.params.id });

    res.status(200).json({ success: true, data: {} });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

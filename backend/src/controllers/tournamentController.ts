import { Request, Response } from 'express';
import Tournament from '../models/Tournament';

export const getTournaments = async (req: Request, res: Response) => {
  try {
    const tournaments = await Tournament.find().populate('teams', 'teamName');
    res.status(200).json({ success: true, count: tournaments.length, data: tournaments });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getTournament = async (req: Request, res: Response) => {
  try {
    const tournament = await Tournament.findById(req.params.id).populate('teams', 'teamName');
    if (!tournament) return res.status(404).json({ success: false, message: 'Tournament not found' });
    res.status(200).json({ success: true, data: tournament });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createTournament = async (req: Request, res: Response) => {
  try {
    const tournament = await Tournament.create(req.body);
    res.status(201).json({ success: true, data: tournament });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateTournament = async (req: Request, res: Response) => {
  try {
    const tournament = await Tournament.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!tournament) return res.status(404).json({ success: false, message: 'Tournament not found' });
    res.status(200).json({ success: true, data: tournament });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteTournament = async (req: Request, res: Response) => {
  try {
    const tournament = await Tournament.findByIdAndDelete(req.params.id);
    if (!tournament) return res.status(404).json({ success: false, message: 'Tournament not found' });
    res.status(200).json({ success: true, data: {} });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

import { Request, Response } from 'express';
import Player from '../models/Player';
import Team from '../models/Team';

// @desc    Get all players
// @route   GET /api/players
// @access  Public
export const getPlayers = async (req: Request, res: Response) => {
  try {
    const players = await Player.find().populate('team', 'teamName');
    res.status(200).json({ success: true, count: players.length, data: players });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single player
// @route   GET /api/players/:id
// @access  Public
export const getPlayer = async (req: Request, res: Response) => {
  try {
    const player = await Player.findById(req.params.id).populate('team', 'teamName');
    if (!player) return res.status(404).json({ success: false, message: 'Player not found' });
    res.status(200).json({ success: true, data: player });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create player
// @route   POST /api/players
// @access  Private (Admin/Organizer)
export const createPlayer = async (req: Request, res: Response) => {
  try {
    const player = await Player.create(req.body);
    
    // If assigned to a team, update team's players array
    if (req.body.team) {
      await Team.findByIdAndUpdate(req.body.team, { $push: { players: player._id } });
    }

    res.status(201).json({ success: true, data: player });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Update player
// @route   PUT /api/players/:id
// @access  Private (Admin/Organizer)
export const updatePlayer = async (req: Request, res: Response) => {
  try {
    const player = await Player.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!player) return res.status(404).json({ success: false, message: 'Player not found' });
    res.status(200).json({ success: true, data: player });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Delete player
// @route   DELETE /api/players/:id
// @access  Private (Admin/Organizer)
export const deletePlayer = async (req: Request, res: Response) => {
  try {
    const player = await Player.findByIdAndDelete(req.params.id);
    if (!player) return res.status(404).json({ success: false, message: 'Player not found' });
    
    if (player.team) {
      await Team.findByIdAndUpdate(player.team, { $pull: { players: player._id } });
    }

    res.status(200).json({ success: true, data: {} });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

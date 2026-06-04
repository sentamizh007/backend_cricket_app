import mongoose, { Schema, Document } from 'mongoose';

export interface ITeam extends Document {
  teamName: string;
  teamLogo?: string;
  captain?: mongoose.Types.ObjectId;
  viceCaptain?: mongoose.Types.ObjectId;
  players: mongoose.Types.ObjectId[];
  matchesPlayed: number;
  wins: number;
  losses: number;
  draws: number;
  points: number;
}

const TeamSchema: Schema = new Schema(
  {
    teamName: { type: String, required: true, unique: true },
    teamLogo: { type: String },
    captain: { type: mongoose.Schema.Types.ObjectId, ref: 'Player' },
    viceCaptain: { type: mongoose.Schema.Types.ObjectId, ref: 'Player' },
    players: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Player' }],
    matchesPlayed: { type: Number, default: 0 },
    wins: { type: Number, default: 0 },
    losses: { type: Number, default: 0 },
    draws: { type: Number, default: 0 },
    points: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model<ITeam>('Team', TeamSchema);

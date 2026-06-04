import mongoose, { Schema, Document } from 'mongoose';

export interface IPlayer extends Document {
  name: string;
  photo?: string;
  role: 'Batsman' | 'Bowler' | 'All-Rounder' | 'Wicket-Keeper';
  battingStyle?: string;
  bowlingStyle?: string;
  team?: mongoose.Types.ObjectId;
  stats: {
    matches: number;
    runs: number;
    average: number;
    strikeRate: number;
    wickets: number;
    economy: number;
    catches: number;
  };
}

const PlayerSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    photo: { type: String },
    role: {
      type: String,
      enum: ['Batsman', 'Bowler', 'All-Rounder', 'Wicket-Keeper'],
      required: true,
    },
    battingStyle: { type: String },
    bowlingStyle: { type: String },
    team: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
    stats: {
      matches: { type: Number, default: 0 },
      runs: { type: Number, default: 0 },
      average: { type: Number, default: 0 },
      strikeRate: { type: Number, default: 0 },
      wickets: { type: Number, default: 0 },
      economy: { type: Number, default: 0 },
      catches: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

export default mongoose.model<IPlayer>('Player', PlayerSchema);

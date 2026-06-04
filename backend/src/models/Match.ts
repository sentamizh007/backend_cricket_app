import mongoose, { Schema, Document } from 'mongoose';

export interface IMatch extends Document {
  tournament?: mongoose.Types.ObjectId;
  teamA: mongoose.Types.ObjectId;
  teamB: mongoose.Types.ObjectId;
  venue: string;
  tossWinner?: mongoose.Types.ObjectId;
  tossDecision?: 'Bat' | 'Bowl';
  battingFirst?: mongoose.Types.ObjectId;
  overs: number;
  status: 'Upcoming' | 'Live' | 'Completed';
  result?: string;
  innings: mongoose.Types.ObjectId[];
  currentInnings?: number; // 1 or 2
}

const MatchSchema: Schema = new Schema(
  {
    tournament: { type: mongoose.Schema.Types.ObjectId, ref: 'Tournament' },
    teamA: { type: mongoose.Schema.Types.ObjectId, ref: 'Team', required: true },
    teamB: { type: mongoose.Schema.Types.ObjectId, ref: 'Team', required: true },
    venue: { type: String, required: true },
    tossWinner: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
    tossDecision: { type: String, enum: ['Bat', 'Bowl'] },
    battingFirst: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
    overs: { type: Number, required: true },
    status: {
      type: String,
      enum: ['Upcoming', 'Live', 'Completed'],
      default: 'Upcoming',
    },
    result: { type: String },
    innings: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Innings' }],
    currentInnings: { type: Number, default: 1 },
  },
  { timestamps: true }
);

export default mongoose.model<IMatch>('Match', MatchSchema);

import mongoose, { Schema, Document } from 'mongoose';

export interface IDelivery {
  ballNumber: number;
  bowler: mongoose.Types.ObjectId;
  batsman: mongoose.Types.ObjectId;
  nonStriker: mongoose.Types.ObjectId;
  runs: number;
  extras: number;
  extraType?: 'Wide' | 'No Ball' | 'Bye' | 'Leg Bye';
  isWicket: boolean;
  wicketType?: 'Bowled' | 'Caught' | 'LBW' | 'Run Out' | 'Stumped' | 'Hit Wicket';
  fielder?: mongoose.Types.ObjectId; // if caught/run out
}

export interface IOver {
  overNumber: number;
  bowler: mongoose.Types.ObjectId;
  runs: number;
  wickets: number;
  deliveries: IDelivery[];
}

export interface IInnings extends Document {
  match: mongoose.Types.ObjectId;
  battingTeam: mongoose.Types.ObjectId;
  bowlingTeam: mongoose.Types.ObjectId;
  totalRuns: number;
  totalWickets: number;
  totalOvers: number; // e.g. 5.4
  overs: IOver[];
  status: 'Ongoing' | 'Completed';
}

const DeliverySchema: Schema = new Schema({
  ballNumber: { type: Number, required: true },
  bowler: { type: mongoose.Schema.Types.ObjectId, ref: 'Player', required: true },
  batsman: { type: mongoose.Schema.Types.ObjectId, ref: 'Player', required: true },
  nonStriker: { type: mongoose.Schema.Types.ObjectId, ref: 'Player', required: true },
  runs: { type: Number, default: 0 },
  extras: { type: Number, default: 0 },
  extraType: { type: String, enum: ['Wide', 'No Ball', 'Bye', 'Leg Bye', null] },
  isWicket: { type: Boolean, default: false },
  wicketType: { type: String, enum: ['Bowled', 'Caught', 'LBW', 'Run Out', 'Stumped', 'Hit Wicket', null] },
  fielder: { type: mongoose.Schema.Types.ObjectId, ref: 'Player' },
});

const OverSchema: Schema = new Schema({
  overNumber: { type: Number, required: true },
  bowler: { type: mongoose.Schema.Types.ObjectId, ref: 'Player', required: true },
  runs: { type: Number, default: 0 },
  wickets: { type: Number, default: 0 },
  deliveries: [DeliverySchema],
});

const InningsSchema: Schema = new Schema(
  {
    match: { type: mongoose.Schema.Types.ObjectId, ref: 'Match', required: true },
    battingTeam: { type: mongoose.Schema.Types.ObjectId, ref: 'Team', required: true },
    bowlingTeam: { type: mongoose.Schema.Types.ObjectId, ref: 'Team', required: true },
    totalRuns: { type: Number, default: 0 },
    totalWickets: { type: Number, default: 0 },
    totalOvers: { type: Number, default: 0 },
    overs: [OverSchema],
    status: { type: String, enum: ['Ongoing', 'Completed'], default: 'Ongoing' },
  },
  { timestamps: true }
);

export default mongoose.model<IInnings>('Innings', InningsSchema);

import mongoose, { Schema, Document } from 'mongoose';

export interface ITournament extends Document {
  name: string;
  format: 'League' | 'Knockout' | 'Round Robin';
  teams: mongoose.Types.ObjectId[];
  startDate?: Date;
  endDate?: Date;
  status: 'Upcoming' | 'Ongoing' | 'Completed';
  fixtures: any[]; // Can be defined further based on format
  pointsTable: any[]; 
}

const TournamentSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    format: {
      type: String,
      enum: ['League', 'Knockout', 'Round Robin'],
      required: true,
    },
    teams: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Team' }],
    startDate: { type: Date },
    endDate: { type: Date },
    status: {
      type: String,
      enum: ['Upcoming', 'Ongoing', 'Completed'],
      default: 'Upcoming',
    },
    fixtures: { type: Array, default: [] },
    pointsTable: { type: Array, default: [] },
  },
  { timestamps: true }
);

export default mongoose.model<ITournament>('Tournament', TournamentSchema);

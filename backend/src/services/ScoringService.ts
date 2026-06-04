import Match from '../models/Match';
import Innings from '../models/Innings';
import Player from '../models/Player';

export class ScoringService {
  /**
   * Adds a delivery to an innings and updates totals.
   */
  static async addDelivery(
    inningsId: string,
    deliveryData: any,
    io?: any // Socket.IO instance
  ) {
    const innings = await Innings.findById(inningsId);
    if (!innings) throw new Error('Innings not found');

    if (innings.status === 'Completed') {
      throw new Error('Innings is already completed');
    }

    const { bowler, batsman, nonStriker, runs, extras, extraType, isWicket, wicketType, fielder } = deliveryData;

    // Calculate total runs for this ball
    const totalBallRuns = runs + extras;

    // Is it a valid ball? (Not a wide or no-ball)
    const isValidBall = extraType !== 'Wide' && extraType !== 'No Ball';

    // Find or create current over
    let currentOver = innings.overs.length > 0 ? innings.overs[innings.overs.length - 1] : null;

    if (!currentOver || currentOver.deliveries.filter(d => d.extraType !== 'Wide' && d.extraType !== 'No Ball').length >= 6) {
      // Need a new over
      currentOver = {
        overNumber: currentOver ? currentOver.overNumber + 1 : 1,
        bowler: bowler,
        runs: 0,
        wickets: 0,
        deliveries: []
      } as any;
      innings.overs.push(currentOver as any);
      // Retrieve the newly pushed over to work with it by reference
      currentOver = innings.overs[innings.overs.length - 1];
    }

    const ballNumber = currentOver.deliveries.length + 1;

    const delivery = {
      ballNumber,
      bowler,
      batsman,
      nonStriker,
      runs,
      extras,
      extraType,
      isWicket,
      wicketType,
      fielder
    };

    currentOver.deliveries.push(delivery);
    currentOver.runs += totalBallRuns;
    if (isWicket) currentOver.wickets += 1;

    // Update Innings Totals
    innings.totalRuns += totalBallRuns;
    if (isWicket) innings.totalWickets += 1;

    // Update overs count (e.g. 5.4)
    const completedOvers = innings.overs.filter(o => o.deliveries.filter(d => d.extraType !== 'Wide' && d.extraType !== 'No Ball').length >= 6).length;
    const currentBallsInActiveOver = innings.overs[innings.overs.length - 1].deliveries.filter(d => d.extraType !== 'Wide' && d.extraType !== 'No Ball').length;
    
    if (currentBallsInActiveOver === 6) {
      innings.totalOvers = completedOvers;
    } else {
      innings.totalOvers = parseFloat(`${completedOvers}.${currentBallsInActiveOver}`);
    }

    // Check if innings is over (10 wickets or max overs reached - need Match to know max overs)
    const match = await Match.findById(innings.match);
    if (match) {
      if (innings.totalWickets >= 10 || innings.totalOvers >= match.overs) {
        innings.status = 'Completed';
        if (match.currentInnings === 1) {
           match.currentInnings = 2;
           await match.save();
        } else {
           match.status = 'Completed';
           await match.save();
        }
      }
    }

    await innings.save();

    // Broadcast socket event
    if (io) {
      io.to(innings.match.toString()).emit('score:update', {
        innings,
        delivery
      });

      if (isWicket) {
        io.to(innings.match.toString()).emit('wicket:update', { innings, delivery });
      }

      if (currentBallsInActiveOver === 6) {
        io.to(innings.match.toString()).emit('over:complete', { innings, currentOver });
      }
      
      if (match?.status === 'Completed') {
        io.to(innings.match.toString()).emit('match:end', match);
      }
    }

    return innings;
  }
}

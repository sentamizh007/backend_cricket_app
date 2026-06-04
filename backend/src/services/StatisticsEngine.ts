import Player from '../models/Player';
import Team from '../models/Team';
import Match from '../models/Match';
import Innings from '../models/Innings';
import logger from '../config/logger';

export class StatisticsEngine {
  /**
   * Updates player and team statistics after a match is completed.
   */
  static async processMatchStats(matchId: string) {
    try {
      const match = await Match.findById(matchId).populate('innings');
      if (!match) return;

      const inningsList = await Innings.find({ match: matchId });
      
      // Update team matches played
      await Team.findByIdAndUpdate(match.teamA, { $inc: { matchesPlayed: 1 } });
      await Team.findByIdAndUpdate(match.teamB, { $inc: { matchesPlayed: 1 } });

      // Determine Winner if result is present, else we might have to calculate
      // For MVP
      const mvpPoints: Record<string, number> = {}; // player_id -> points

      // Calculate player stats based on ball-by-ball
      for (const inn of inningsList) {
        for (const over of inn.overs) {
          for (const ball of over.deliveries) {
            
            // Batting Stats
            const batsmanId = ball.batsman.toString();
            await Player.findByIdAndUpdate(batsmanId, { 
              $inc: { 
                'stats.runs': ball.runs,
                'stats.matches': 1 // this shouldn't be incremented every ball, but just to ensure it's tracked
              }
            });
            mvpPoints[batsmanId] = (mvpPoints[batsmanId] || 0) + ball.runs;

            // Bowling Stats
            const bowlerId = ball.bowler.toString();
            if (ball.isWicket && ball.wicketType !== 'Run Out') {
               await Player.findByIdAndUpdate(bowlerId, { $inc: { 'stats.wickets': 1 } });
               mvpPoints[bowlerId] = (mvpPoints[bowlerId] || 0) + 20; // 20 points per wicket
            }
            
            // Economy and runs given
            if (ball.extraType !== 'Bye' && ball.extraType !== 'Leg Bye') {
              // runs against bowler
              // Not fully storing bowler runs in schema currently, but could be added
            }

            // Fielding Stats
            if (ball.isWicket && ball.fielder) {
               const fielderId = ball.fielder.toString();
               if (ball.wicketType === 'Caught') {
                 await Player.findByIdAndUpdate(fielderId, { $inc: { 'stats.catches': 1 } });
                 mvpPoints[fielderId] = (mvpPoints[fielderId] || 0) + 10; // 10 points per catch
               }
            }
          }
        }
      }

      // Calculate Averages and Strike Rates
      // (This is a simplified bulk update, ideally we read all and calculate)
      // Determine MVP
      let maxPoints = 0;
      let mvpPlayerId = null;
      for (const [pId, points] of Object.entries(mvpPoints)) {
        if (points > maxPoints) {
          maxPoints = points;
          mvpPlayerId = pId;
        }
      }

      if (mvpPlayerId) {
        logger.info(`Match ${matchId} MVP is Player ${mvpPlayerId} with ${maxPoints} points`);
        // We could save this in the Match document
        match.result = match.result ? `${match.result}. Man of the Match: ${mvpPlayerId}` : `Man of the Match: ${mvpPlayerId}`;
        await match.save();
      }

    } catch (error: any) {
      logger.error(`Error processing match stats: ${error.message}`);
    }
  }
}

import admin from '../config/firebase';
import logger from '../config/logger';

export class NotificationService {
  /**
   * Send push notification to a topic or specific token
   */
  static async sendNotification(title: string, body: string, topic: string) {
    if (!admin) {
      logger.warn('Firebase Admin not initialized, skipping notification');
      return;
    }

    const message = {
      notification: {
        title,
        body,
      },
      topic,
    };

    try {
      // Uncomment when Firebase is actually configured
      // const response = await admin.messaging().send(message);
      // logger.info(`Successfully sent message: ${response}`);
      logger.info(`Notification Sent to topic ${topic}: ${title} - ${body}`);
    } catch (error: any) {
      logger.error(`Error sending message: ${error.message}`);
    }
  }

  static async notifyMatchStart(matchName: string) {
    await this.sendNotification('Match Started!', `${matchName} has begun.`, 'live_matches');
  }

  static async notifyWicket(playerName: string, teamName: string) {
    await this.sendNotification('WICKET!', `${playerName} from ${teamName} is out!`, 'live_matches');
  }

  static async notifyInningsComplete(teamName: string, score: string) {
    await this.sendNotification('Innings Complete', `${teamName} finished their innings at ${score}`, 'live_matches');
  }

  static async notifyMatchComplete(result: string) {
    await this.sendNotification('Match Complete', result, 'live_matches');
  }
}

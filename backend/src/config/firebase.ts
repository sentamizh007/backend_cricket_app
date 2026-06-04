import admin from 'firebase-admin';
import logger from './logger';

// Setup stub for Firebase Admin. In production, provide the serviceAccountKey.json path or env variables
try {
  // admin.initializeApp({
  //   credential: admin.credential.cert(serviceAccount)
  // });
  logger.info('Firebase Admin initialized (Stub)');
} catch (error: any) {
  logger.error(`Firebase Admin initialization error: ${error.message}`);
}

export default admin;

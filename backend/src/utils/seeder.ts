import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User';
import Team from '../models/Team';
import Player from '../models/Player';
import bcrypt from 'bcrypt';
import connectDB from '../config/database';

dotenv.config();
connectDB();

const importData = async () => {
  try {
    await User.deleteMany();
    await Team.deleteMany();
    await Player.deleteMany();

    // Create Admin
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@cricketscore.com',
      password: hashedPassword, // The pre-save hook handles hashing usually, but this bypasses pre save when doing bulk sometimes. Actually, create triggers pre-save, so passing unhashed is fine.
      role: 'Admin'
    });

    // We can't pass hashed password if pre-save hashes it again.
    // Let's just create raw and let the hook do it:
    await User.deleteMany();
    await User.create({
      name: 'Admin User',
      email: 'admin@cricketscore.com',
      password: 'password123',
      role: 'Admin'
    });

    // Create Team
    const teamA = await Team.create({ teamName: 'India' });
    const teamB = await Team.create({ teamName: 'Australia' });

    // Create Players
    const virat = await Player.create({ name: 'Virat Kohli', role: 'Batsman', team: teamA._id });
    const bumrah = await Player.create({ name: 'Jasprit Bumrah', role: 'Bowler', team: teamA._id });
    const smith = await Player.create({ name: 'Steve Smith', role: 'Batsman', team: teamB._id });
    const starc = await Player.create({ name: 'Mitchell Starc', role: 'Bowler', team: teamB._id });

    // Link Players to Teams
    teamA.players.push(virat._id as mongoose.Types.ObjectId, bumrah._id as mongoose.Types.ObjectId);
    await teamA.save();

    teamB.players.push(smith._id as mongoose.Types.ObjectId, starc._id as mongoose.Types.ObjectId);
    await teamB.save();

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await User.deleteMany();
    await Team.deleteMany();
    await Player.deleteMany();

    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}

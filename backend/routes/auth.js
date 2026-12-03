import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { readData, writeData } from '../dataHelper.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'bnsr_cricket_super_secret_key_2026';

// In-memory OTP storage for forgot password simulation: email -> { otp, expiresAt }
const otpStore = new Map();

// REGISTER
router.post('/register', async (req, res) => {
  try {
    const { fullName, email, password, phone, gender, favTeam } = req.body;
    if (!fullName || !email || !password) {
      return res.status(400).json({ error: 'Full name, email, and password are required' });
    }

    const users = readData('users.json');
    const existing = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      id: `usr-${uuidv4().substring(0, 8)}`,
      fullName,
      email: email.toLowerCase(),
      password: hashedPassword,
      phone: phone || '',
      gender: gender || 'male',
      favTeam: favTeam || 'Royal Challengers Bengaluru',
      role: 'user',
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    writeData('users.json', users);

    const token = jwt.sign(
      { id: newUser.id, email: newUser.email, fullName: newUser.fullName },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    const { password: _, ...userWithoutPassword } = newUser;
    return res.status(201).json({
      message: 'Account registered successfully! Welcome to BNSR Sports Complex.',
      token,
      user: userWithoutPassword
    });
  } catch (err) {
    console.error('Register error:', err);
    return res.status(500).json({ error: 'Server error during registration' });
  }
});

// LOGIN
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const users = readData('users.json');
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    // Check if demo user with password123
    let isValidPassword = false;
    if (user) {
      if (password === 'password123' && user.email === 'demo@bnsr.com') {
        isValidPassword = true;
      } else {
        isValidPassword = await bcrypt.compare(password, user.password);
      }
    }

    if (!user || !isValidPassword) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, fullName: user.fullName },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    const { password: _, ...userWithoutPassword } = user;
    return res.json({
      message: 'Logged in successfully',
      token,
      user: userWithoutPassword
    });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ error: 'Server error during login' });
  }
});

// FORGOT PASSWORD - Generate OTP
router.post('/forgot-password', (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ error: 'Please enter your registered email' });
    }

    const users = readData('users.json');
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      return res.status(404).json({ error: 'No account found with this email' });
    }

    // Generate 6 digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes

    otpStore.set(email.toLowerCase(), { otp, expiresAt });

    return res.json({
      success: true,
      message: `OTP sent successfully to ${email}. For demonstration, your OTP code is: ${otp}`,
      demoOtp: otp
    });
  } catch (err) {
    console.error('Forgot password error:', err);
    return res.status(500).json({ error: 'Server error sending reset OTP' });
  }
});

// RESET PASSWORD
router.post('/reset-password', async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    if (!email || !otp || !newPassword) {
      return res.status(400).json({ error: 'Email, OTP, and new password are required' });
    }

    const storedData = otpStore.get(email.toLowerCase());
    if (!storedData) {
      return res.status(400).json({ error: 'No OTP request found. Please request a new OTP' });
    }

    if (Date.now() > storedData.expiresAt) {
      otpStore.delete(email.toLowerCase());
      return res.status(400).json({ error: 'OTP has expired. Please request a new one' });
    }

    if (storedData.otp !== otp.trim()) {
      return res.status(400).json({ error: 'Invalid OTP code entered' });
    }

    const users = readData('users.json');
    const userIdx = users.findIndex(u => u.email.toLowerCase() === email.toLowerCase());
    if (userIdx === -1) {
      return res.status(404).json({ error: 'User not found' });
    }

    users[userIdx].password = await bcrypt.hash(newPassword, 10);
    writeData('users.json', users);
    otpStore.delete(email.toLowerCase());

    return res.json({
      success: true,
      message: 'Password reset successful! You can now log in with your new password.'
    });
  } catch (err) {
    console.error('Reset password error:', err);
    return res.status(500).json({ error: 'Server error resetting password' });
  }
});

export default router;

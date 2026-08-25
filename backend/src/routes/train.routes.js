import { Router } from 'express';
import { searchTrainsHandler } from '../controllers/train.controller.js';

const router = Router();

/**
 * @route   GET /api/v1/trains/search
 * @desc    Search for direct trains between source and destination stations
 * @access  Public
 */
router.get('/search', searchTrainsHandler);

export default router;

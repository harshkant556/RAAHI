import { Router } from 'express';
import trainRoutes from './train.routes.js';

const router = Router();

// Mount train routes at /trains -> /api/v1/trains
router.use('/trains', trainRoutes);

export default router;

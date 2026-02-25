import { Router } from 'express';
import { getDashboardData } from '../controllers/dashboardController';
import { applyToJob } from '../controllers/applicationController';

import { upload } from '../middlewares/uploadMiddleware'
const router = Router();

router.get('/', getDashboardData);

// router.get('/candidate/applications/:id', candidateApplications);
// c6efa075-f55c-4e70-a13e-afc3c7eb221b
export default router;
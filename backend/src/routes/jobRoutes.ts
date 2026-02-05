import { Router } from 'express';
import { addJob, getJobs } from '../controllers/jobController';
import { applyToJob } from '../controllers/applicationController';

import { upload } from '../middlewares/uploadMiddleware'
const router = Router();

router.get('/', getJobs);
router.post('/create', addJob);
router.post('/:jobId/apply', upload.single('resume'), applyToJob);
// c6efa075-f55c-4e70-a13e-afc3c7eb221b
export default router;
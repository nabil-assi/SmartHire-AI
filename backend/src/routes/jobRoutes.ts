import { Router } from 'express';
import { addJob, getJobs, getJobById, changeJobStatus, deleteJob, getApplicationsForJob } from '../controllers/jobController';
import { applyToJob } from '../controllers/applicationController';

import { upload } from '../middlewares/uploadMiddleware'
const router = Router();

router.get('/', getJobs);
router.get('/:id', getJobById);
router.post('/create', addJob);
router.post('/:jobId/apply', upload.single('cv'), applyToJob);
router.patch('/:id/change-status', changeJobStatus);
router.delete('/:id/delete', deleteJob);
router.get('/:id/applications', getApplicationsForJob);


// router.get('/candidate/applications/:id', candidateApplications);
// c6efa075-f55c-4e70-a13e-afc3c7eb221b
export default router;
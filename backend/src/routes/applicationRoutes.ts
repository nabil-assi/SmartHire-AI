import { Router } from 'express';
import { getAllApplication, getCandidateApplications, getApplicationsForJob} from '../controllers/applicationController';
// import { applyToJob} from '../controllers/applicationController';

const router = Router();

router.get('/', getApplicationsForJob);
router.get('/my', getCandidateApplications);
router.get('/:id', getApplicationsForJob);
// router.get('/me', applyToJob);
// c6efa075-f55c-4e70-a13e-afc3c7eb221b
export default router;
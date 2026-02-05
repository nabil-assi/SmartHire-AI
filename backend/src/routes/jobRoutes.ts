import { Router } from 'express';
import { addJob, constrenderJob } from '../controllers/jobController';

const router = Router();

router.get('/', constrenderJob);
router.post('/create', addJob);

export default router;
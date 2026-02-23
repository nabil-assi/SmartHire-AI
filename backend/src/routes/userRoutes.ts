import { Router } from 'express';
import { getUsers, getUserById} from '../controllers/userController';
// import { applyToJob} from '../controllers/applicationController';

const router = Router();

router.get('/', getUsers);
router.get('/:id', getUserById);
// router.post('/logout', addJob);
// router.get('/me', applyToJob);
// c6efa075-f55c-4e70-a13e-afc3c7eb221b
export default router;
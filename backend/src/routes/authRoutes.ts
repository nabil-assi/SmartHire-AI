import { Router } from 'express';
import { registerUser, loginUser } from '../controllers/authController';
// import { applyToJob} from '../controllers/applicationController';

const router = Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
// router.post('/logout', addJob);
// router.get('/me', applyToJob);
// c6efa075-f55c-4e70-a13e-afc3c7eb221b
export default router;
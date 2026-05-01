import { Router }             from 'express';
import * as studioController  from '../controllers/studio.controller.js';

const router = Router();

router.get('/',          studioController.getAll);
router.post('/',         studioController.create);
router.get('/:id/games', studioController.getStudioGames);

export default router;

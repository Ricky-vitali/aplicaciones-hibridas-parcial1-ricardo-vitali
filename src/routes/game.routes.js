import { Router }           from 'express';
import * as gameController  from '../controllers/game.controller.js';

const router = Router();

router.get('/',       gameController.getAll);
router.post('/',      gameController.create);
router.put('/:id',    gameController.update);
router.delete('/:id', gameController.remove);

export default router;

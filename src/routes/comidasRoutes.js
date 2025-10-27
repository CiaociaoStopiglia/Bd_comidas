import { Router } from 'express';
import * as comidaController from '../controllers/comidasController.js';

const router = Router();

router.get('/', comidaController.encontreTodos); 
router.post('/', comidaController.criar); 
router.get('/:id', comidaController.encontreUm); 
router.put('/:id', comidaController.atualizar); 
router.delete('/:id', comidaController.deletar); 

export default router;
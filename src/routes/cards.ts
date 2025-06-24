import { Router } from 'express';

import {
  getCards, createCard, deleteCardById, likeCard, dislikeCard,
} from '../controllers/cards';

const cardRoutes = Router();

cardRoutes.get('/', getCards);

cardRoutes.post('/', createCard);

cardRoutes.delete('/:id', deleteCardById);

cardRoutes.put('/:id/like', likeCard);

cardRoutes.delete('/:id/dislike', dislikeCard);

export default cardRoutes;

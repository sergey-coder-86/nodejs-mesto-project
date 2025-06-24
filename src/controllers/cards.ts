import { Request, Response } from 'express';
import Card from '../models/card';
import HTTPCodes from '../utils/codes';

export const getCards = (req: Request, res: Response) => {
  Card.find({})
    .then((card) => res.send(card))
    .catch(() => res.status(HTTPCodes.INTERNAL_SERVER_ERROR).send({ message: 'На сервере произошла ошибка' }));
};

export const createCard = (req: Request, res: Response) => {
  const { name, link } = req.body;

  Card.create({ name, link, owner: (req as any).user._id })
    .then((card) => res.status(HTTPCodes.CREATED).send(card))
    .catch((err) => {
      if (err.name === 'ValidationError') {
        res.status(HTTPCodes.BAD_REQUEST_ERROR).send({ message: 'Некорректные данные' });
        return;
      }
      res.status(HTTPCodes.INTERNAL_SERVER_ERROR).send({ message: 'На сервере произошла ошибка' });
    });
};

export const deleteCardById = (req: Request, res: Response) => {
  Card.findByIdAndDelete(req.params.id)
    .then((card) => {
      if (!card) {
        res.status(HTTPCodes.NOT_FOUND_ERROR).send({ message: 'Карточка не найдена' });
        return;
      }
      res.send(card);
    })
    .catch((err) => {
      if (err.name === 'CastError') {
        res.status(HTTPCodes.BAD_REQUEST_ERROR).send({ message: 'Некорректный ID карточки' });
        return;
      }
      res.status(HTTPCodes.INTERNAL_SERVER_ERROR).send({ message: 'На сервере произошла ошибка' });
    });
};

export const likeCard = (req: Request, res: Response) => {
  Card.findByIdAndUpdate(
    req.params.id,
    { $addToSet: { likes: (req as any).user._id } },
    { new: true },
  )
    .then((card) => {
      if (!card) {
        res.status(HTTPCodes.NOT_FOUND_ERROR).send({ message: 'Карточка не найдена' });
        return;
      }
      res.send(card);
    })
    .catch((err) => {
      if (err.name === 'CastError') {
        res.status(HTTPCodes.BAD_REQUEST_ERROR).send({ message: 'Некорректный ID карточки' });
        return;
      }
      res.status(HTTPCodes.INTERNAL_SERVER_ERROR).send({ message: 'На сервере произошла ошибка' });
    });
};

export const dislikeCard = (req: Request, res: Response) => {
  Card.findByIdAndUpdate(
    req.params.id,
    { $pull: { likes: (req as any).user._id } },
    { new: true },
  )
    .then((card) => {
      if (!card) {
        res.status(HTTPCodes.NOT_FOUND_ERROR).send({ message: 'Карточка не найдена' });
        return;
      }
      res.send(card);
    })
    .catch((err) => {
      if (err.name === 'CastError') {
        res.status(HTTPCodes.BAD_REQUEST_ERROR).send({ message: 'Некорректный ID карточки' });
        return;
      }
      res.status(HTTPCodes.INTERNAL_SERVER_ERROR).send({ message: 'На сервере произошла ошибка' });
    });
};

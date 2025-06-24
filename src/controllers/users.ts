import { Request, Response } from 'express';
import User from '../models/user';
import HTTPCodes from '../utils/codes';
// import { ObjectId } from 'mongodb';
// import mongoose from 'mongoose';

export const getUsers = (req: Request, res: Response) => {
  User.find({})
    .then((user) => res.send(user))
    .catch(() => res.status(HTTPCodes.INTERNAL_SERVER_ERROR).send({ message: 'На сервере произошла ошибка' }));
};

export const getUserById = (req: Request, res: Response) => {
  User.findById(req.params.id)
    .then((user) => {
      if (!user) {
        res.status(HTTPCodes.NOT_FOUND_ERROR).send({ message: 'Пользователь не найден' });
        return;
      }
      res.send(user);
    })
    .catch((err) => {
      if (err.name === 'CastError') {
        res.status(HTTPCodes.BAD_REQUEST_ERROR).send({ message: 'Некорректный ID пользователя' });
        return;
      }
      res.status(HTTPCodes.INTERNAL_SERVER_ERROR).send({ message: 'На сервере произошла ошибка' });
    });
};

export const createUser = (req: Request, res: Response) => {
  const { name, about, avatar } = req.body;

  User.create({ name, about, avatar })
    .then((user) => res.status(HTTPCodes.CREATED).send(user))
    .catch((err) => {
      if (err.name === 'ValidationError') {
        res.status(HTTPCodes.BAD_REQUEST_ERROR).send({ message: 'Некорректные данные' });
        return;
      }
      res.status(HTTPCodes.INTERNAL_SERVER_ERROR).send({ message: 'На сервере произошла ошибка' });
    });
};

export const updateProfile = (req: Request, res: Response) => {
  const { name, about } = req.body;
  User.findByIdAndUpdate(
    (req as any).user._id,
    { name, about },
    { new: true, runValidators: true },
  )
    .then((user) => {
      if (!user) {
        res.status(HTTPCodes.NOT_FOUND_ERROR).send({ message: 'Пользователь не найден' });
        return;
      }
      res.send(user);
    })
    .catch((err) => {
      if (err.name === 'ValidationError') {
        res.status(HTTPCodes.BAD_REQUEST_ERROR).send({ message: 'Некорректные данные' });
        return;
      }
      res.status(HTTPCodes.INTERNAL_SERVER_ERROR).send({ message: 'На сервере произошла ошибка' });
    });
};

export const updateAvatar = (req: Request, res: Response) => {
  const { avatar } = req.body;
  User.findByIdAndUpdate(
    (req as any).user._id,
    { avatar },
    { new: true, runValidators: true },
  )
    .then((user) => {
      if (!user) {
        res.status(HTTPCodes.NOT_FOUND_ERROR).send({ message: 'Пользователь не найден' });
        return;
      }
      res.send(user);
    })
    .catch((err) => {
      if (err.name === 'ValidationError') {
        res.status(HTTPCodes.BAD_REQUEST_ERROR).send({ message: 'Некорректные данные' });
        return;
      }
      res.status(HTTPCodes.INTERNAL_SERVER_ERROR).send({ message: 'На сервере произошла ошибка' });
    });
};

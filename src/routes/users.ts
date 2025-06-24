// routes/users.ts
import { Router } from 'express';

import {
  getUserById, getUsers, createUser, updateProfile, updateAvatar,
} from '../controllers/users';

const userRoutes = Router();

userRoutes.get('/', getUsers);

userRoutes.get('/:id', getUserById);

userRoutes.post('/', createUser);

userRoutes.patch('/me', updateProfile);

userRoutes.patch('/me/avatar', updateAvatar);

export default userRoutes;

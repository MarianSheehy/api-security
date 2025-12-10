'use strict';

import { Router } from 'express';
import { UserController } from './controllers/user-controller.mjs';
import { UserService } from './services/user-service.mjs';
import { UserStorage } from './storage/user-storage.mjs';

const router = Router();

const userService = new UserService(new UserStorage());
const userController = new UserController(userService);

router.get('/:id', async (req, res) => {
  const { status, body } = await userController.getUserById(req, res);
  return res.status(status).send(body);
});

router.post('/', async (req, res, next) => {
  try {
    const { status, body } = await userController.createUser(req, res);
    return res.status(status).send(body);
  } catch (e) {
    next(e);
  }
});

router.get("/", async (req, res, next) => {
  try {
    const { status, body } = await userController.listUsers(req, res);
    return res.status(status).send(body);
  } catch (e) {
    next(e);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const { status, body } = await userController.deleteUser(req, res);
    return res.status(status).send(body);
  } catch (e) {
    next(e);
  }
});

export { router };
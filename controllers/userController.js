import * as userService from '../services/userService.js';

export function getAllUsers(req, res) {
  const users = userService.getAllUsers();

  res.status(200).json(users);
}

export function getUserById(req, res) {
  const id = req.params.id;
  console.log(id);
  const user = userService.getUserById(id);
  console.log(user);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  res.status(200).json(user);
}

export function createUser(req, res) {
    const {name, email} = req.body;   
    const newUser = userService.createUser({name, email});

    res.status(200).json(newUser);
}

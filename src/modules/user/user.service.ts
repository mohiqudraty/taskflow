import * as userRepository from "./user.repository";

export const getAllUsers = async () => {
  return userRepository.findAllUsers();
};

export const getUserById = async (id: number) => {
  return userRepository.findUserById(id);
};

export const getUserByEmail = async (email: string) => {
  return userRepository.findUserByEmail(email);
};

export const createUser = async (payLoad: any) => {
  const existingUser = await userRepository.findUserByEmail(payLoad.email);
  if (existingUser) {
    return { ok: false, message: "User with this email already exists." };
  }
  const user = await userRepository.createUser(payLoad);
  return { ok: true, data: user };
};

export const updateUser = async (id: number, data: any) => {
  return userRepository.updateUser(id, data);
};

export const deleteUser = async (id: number) => {
  return userRepository.deleteUser(id);
};

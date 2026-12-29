import type { NewUser } from "../../db/schema/users";
import * as userRepository from "./user.repository";
import { CreateUserInputType, UpdateUserInputType } from "./user.validation";

export const getAllUsers = () => {
  return userRepository.findAll();
};

export const getUserById = (id: number) => {
  return userRepository.findById(id);
};

export const createUser = async (payload: CreateUserInputType) => {
  const existing = await userRepository.findByEmail(payload.email);
  if (existing) {
    return { ok: false as const, error: "Email already in use" };
  }

  const user = await userRepository.create(payload);
  return { ok: true as const, data: user };
};

export const updateUser = async (id: number, payload: UpdateUserInputType) => {
  const existing = await userRepository.findById(id);
  if (!existing) {
    return { ok: false as const, error: "User not found" };
  }

  if (payload.email !== undefined) {
    const emaailOwner = await userRepository.findByEmail(payload.email);
    if (emaailOwner && emaailOwner.id !== id) {
      return {
        ok: false as const,
        reason: "Email Taken",
        error: "Email already in use",
      };
    }
  }
  const updated = await userRepository.update(id, payload);
  if (!updated) {
    return {
      ok: false as const,
      reason: "NOT FOUND",
      error: "Failed to update user",
    };
  }
  return { ok: true as const, data: updated };
};

export const deleteUser = async (id: number) => {
  const existing = await userRepository.findById(id);
  if (!existing) {
    return { ok: false as const, error: "User not found" };
  }
  const deleted = await userRepository.remove(id);
  if (!deleted) {
    return { ok: false as const, error: "Failed to delete user" };
  }
  return { ok: true as const, data: deleted };
};

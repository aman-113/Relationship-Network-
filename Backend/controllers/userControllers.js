import User from "../models/users.js";
import Friendship from "../models/friendship.js";
import { Op } from "sequelize";

// Helper to calculate popularity
async function calculatePopularity(userId) {
  const user = await User.findByPk(userId, { include: { model: User, as: "Friends" } });
  if (!user) return 0;
  const friends = user.Friends;

  let sharedHobbies = 0;
  for (const friend of friends) {
    const common = user.hobbies.filter(h => friend.hobbies.includes(h));
    sharedHobbies += common.length;
  }

  return friends.length + sharedHobbies * 0.5;
}

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({ include: { model: User, as: "Friends" } });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createUser = async (req, res) => {
  try {
    const { username, age, hobbies } = req.body;
    if (!username || !age || !hobbies)
      return res.status(400).json({ message: "Missing required fields" });

    const user = await User.create({ username, age, hobbies });
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id);
    if (!user) return res.status(404).json({ message: "User not found" });

    await user.update(req.body);
    const popularity = await calculatePopularity(id);
    user.popularityScore = popularity;
    await user.save();

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id, { include: { model: User, as: "Friends" } });
    if (!user) return res.status(404).json({ message: "User not found" });
    if (user.Friends.length > 0)
      return res.status(409).json({ message: "Unlink all friends before deleting" });

    await user.destroy();
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const linkUsers = async (req, res) => {
  try {
    const { id } = req.params;
    const { friendId } = req.body;

    if (id === friendId)
      return res.status(400).json({ message: "Cannot link user to themselves" });

    const [user, friend] = await Promise.all([
      User.findByPk(id),
      User.findByPk(friendId),
    ]);
    if (!user || !friend)
      return res.status(404).json({ message: "User not found" });

    const existing = await Friendship.findOne({
      where: {
        [Op.or]: [
          { userId: id, friendId },
          { userId: friendId, friendId: id },
        ],
      },
    });

    if (existing)
      return res.status(409).json({ message: "Relationship already exists" });

    await user.addFriend(friend);
    await friend.addFriend(user);

    const popularity1 = await calculatePopularity(id);
    const popularity2 = await calculatePopularity(friendId);
    await user.update({ popularityScore: popularity1 });
    await friend.update({ popularityScore: popularity2 });

    res.json({ message: "Friendship linked successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const unlinkUsers = async (req, res) => {
  try {
    const { id } = req.params;
    const { friendId } = req.body;

    const [user, friend] = await Promise.all([
      User.findByPk(id),
      User.findByPk(friendId),
    ]);
    if (!user || !friend)
      return res.status(404).json({ message: "User not found" });

    await user.removeFriend(friend);
    await friend.removeFriend(user);

    const popularity1 = await calculatePopularity(id);
    const popularity2 = await calculatePopularity(friendId);
    await user.update({ popularityScore: popularity1 });
    await friend.update({ popularityScore: popularity2 });

    res.json({ message: "Friendship removed" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getGraph = async (req, res) => {
  try {
    const users = await User.findAll({ include: { model: User, as: "Friends" } });
    const graph = users.map((u) => ({
      id: u.id,
      username: u.username,
      friends: u.Friends.map((f) => f.id),
    }));
    res.json({ nodes: users, edges: graph });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


const calculateTotalBalance = (users) =>
  users.reduce((sum, user) => sum + user.balance, 0);


const getUsersWithFriend = (users, friendName) =>
  users
    .filter((user) => user.friends.some((friend) => friend.name === friendName))
    .map((user) => user.name);


const getNamesSortedByFriendsCount = (users) =>
  users
    .slice()
    .sort((a, b) => a.friends.length - b.friends.length)
    .map((user) => user.name);


const getSortedUniqueSkills = (users) =>
  [...new Set(users.flatMap((user) => user.skills))].sort();

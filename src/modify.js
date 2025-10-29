const filterVipUsers = (users, vipUserIdsSet) => {
  return users.filter((user) => vipUserIdsSet.has(user.id));
};

const multiplicativeAverage = (nums) => {
  return nums.reduce((acc, currVal) => (acc * currVal)) / nums.length
};

module.exports = {
  filterVipUsers,
  multiplicativeAverage,
};

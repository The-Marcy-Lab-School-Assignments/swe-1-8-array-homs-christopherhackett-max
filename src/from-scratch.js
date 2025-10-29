// find
const getUserById = (users, id) => {
  return users.find((user) => user.id === id)
};

// findIndex
const getIndexOfApple = (foods) => {
  return foods.findIndex((food) => food.name === 'apple')
};

// reduce
const getSquaredTotal = (numbers) => {
  return numbers.reduce((square, num) => square + (num * num), 0);
};

// every
const hasOnlyEvenNumbers = (nums) => {
  if (nums.length === 0) {
    return false
  }
  return nums.every((number) => number % 2 === 0);
};

// some
const anyGreaterThan10 = (arr) => {
  return arr.some((greater) => greater > 10)
};

// Use your judgement to decide which array method to use!
const roundAll = (arr) => {
  return arr.map((num) => Math.round(num))
};

const onlyStrings = (arr) => {
  return arr.filter((value) => typeof value === "string")
};

const stringsToLength = (arr) => {
  return arr.map((length) => length.length)
};

const totalGreaterThanGiven = (arr, num) => {
  return (arr.reduce((acc, current) => acc + current, 0)) > num;
};

const numberOfLongWords = (arr) => {
  return arr.filter((words) => words.length > 4).length;
};

const numberOfCharacters = (str) => {
  const freq = {};
  str.split('').forEach((char) => freq[char] = (freq[char] || 0) + 1);
  return freq;
};

const removeJerkFromCompany = (arr) => {
  const index = arr.findIndex((person) => person.personality === "jerk")
  arr.splice(index, 1);

};

const chosenCoordinates = (coords, num) => {
  return coords.find((pair) => pair[0] + pair[1] === num)
};

// Sorting Functions
const sortWords = (Words) => {
  return Words.toSorted()

};

const sortNumbers = (numbers) => {
  return numbers.sort((a, b) => a - b)
};

const sortNumbersBetter = (numbers, isDecending) => {
  if (isDecending === true) {
    return numbers.sort((a, b) => b - a)
  } else {
    return numbers.sort((a, b) => a - b)
  }
};

const sortUsersByOrder = (arr) => {
  return arr.toSorted((a, b) => a.order - b.order)

};

const sortUsersByName = (arr) => {
  return arr.toSorted((a, b) => {
    if (a.name.toLowerCase() < b.name.toLowerCase()) {
      return -1
    } else if (a.name.toLowerCase() > b.name.toLowerCase()) {
      return 1
    }
    return 0
  })
};

module.exports = {
  getUserById,
  getSquaredTotal,
  hasOnlyEvenNumbers,
  getIndexOfApple,
  numberOfCharacters,
  anyGreaterThan10,
  roundAll,
  removeJerkFromCompany,
  onlyStrings,
  chosenCoordinates,
  stringsToLength,
  totalGreaterThanGiven,
  numberOfLongWords,
  sortWords,
  sortNumbers,
  sortNumbersBetter,
  sortUsersByOrder,
  sortUsersByName,
};

const { sortNumbers } = require("./from-scratch");

const users = [
    { name: 'Alice', order: 2 },
    { name: 'Bob', order: 4 },
    { name: 'Charlie', order: 1 },
    { name: 'Diana', order: 3 },
];
const sortUsersByOrder = (arr) => {
    return arr.sort((a, b) => a.order - b.order)
};

console.log(sortUsersByOrder(users))
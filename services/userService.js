import users from '../data/users.js';

export function getAllUsers () {
    return users;
}

export function getUserById (id) {
    console.log('id='+id);
    return users.find(user => user.id == id);
}

export function createUser (user) {
    console.log(user);
    return users.push ( {
        id : users.length + 1,
        name: user.name,
        email: user.email
    })
}

import fs from 'fs';
import path from 'path';

const dbPath = path.join(process.cwd(), 'data', 'users.json');

export function getUsers() {
    try {
        const fileData = fs.readFileSync(dbPath, 'utf8');
        return JSON.parse(fileData);
    } catch (error) {
        // If file doesn't exist or is empty, return empty array or default
        return [];
    }
}

export function addUser(user) {
    const users = getUsers();
    // Check if user already exists
    if (users.find(u => u.email === user.email)) {
        throw new Error('User already exists');
    }
    users.push(user);
    fs.writeFileSync(dbPath, JSON.stringify(users, null, 2));
    return user;
}

export function findUserByEmail(email) {
    const users = getUsers();
    return users.find(user => user.email === email);
}

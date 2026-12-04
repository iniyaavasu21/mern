
import bcrypt from "bcryptjs";

const password = "iniyaaaa123";

// Generate hashed password
const hashedPassword = await bcrypt.hash(password, 12);

console.log("Original Password:", password);
console.log("Hashed Password:", hashedPassword);

// Compare password
const isMatch = await bcrypt.compare(
    "iniyaaaa123",
    hashedPassword
);

console.log("Password Match:", isMatch);

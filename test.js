const user = {
  name: "John Doe",
  email: "john@gmail.com",
  address: "indore , India",
  socialMedia: ["Instagram", "Watsapp", "Snapchat", "LinkedIn"],
};

// Save Item
localStorage.setItem("userData", JSON.stringify(user));

// Get Item
const data = JSON.parse(localStorage.getItem("userData"));
console.log(data.name);

// Remove Item
const remove = JSON.stringify(localStorage.removeItem("userData"));

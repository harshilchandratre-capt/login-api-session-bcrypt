const express = require("express");
const session = require("express-session");
const bcrypt = require("bcrypt");

const app = express();
app.use(express.json());

// session middleware
app.use(
  session({
    secret: "gh463hl63hlkh43h6f",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      maxAge: 60000,
    },
  })
);

// fake database
const users = [
  {
    id: 1,
    username: "harshil",
    passwordHash: bcrypt.hashSync("1234", 10),
  },
  {
    id: 2,
    username: "akshat",
    passwordHash: bcrypt.hashSync("5678", 10),
  },
];

// login route
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  //   find user
  const user = users.find((users) => users.username === username);
  if (!user) return res.status(401).json({ message: "user not found!" });

  //   check password
  const valid = bcrypt.compareSync(password, user.passwordHash);
  if (!valid) return res.status(401).json({ message: "invalid password!" });

  //   store user info "id" as session
  req.session.userId = user.id;
  res.json({ message: "Logged in!" });
});

// protected endpoint
app.get("/profile", (req, res) => {
  if (!req.session.userId) return res.json({ message: "please login first!" });

  const user = users.find((users) => users.id === req.session.userId);
  res.json({ id: user.id, username: user.username });
});

// logout
app.post("/logout", (req, res) => {
  req.session.destroy(() => {
    res.json({ message: "Logged out!" });
  });
});

app.get("/", (req, res) => {
  res.json({ message: "session story..." });
});

app.listen(3000, () => {
  console.log(`http://localhost:3000`);
});

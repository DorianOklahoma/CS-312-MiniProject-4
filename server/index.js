import express from "express";
import bodyParser from "body-parser";
import cors from "cors";

const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());

// save users, posts, and initialize post id
const users = [];
let posts = [];
let newID = 1;

// check user signup
app.post("/signup", (req, res) => {
  const {user_id, password, name} = req.body;
  if (users.find((user) => user.user_id === user_id))
    return res.json({success: false, message: "User already exists"});

  users.push({user_id, password, name});
  res.json({success: true, message: "Signup successful"});
});

// check user signion
app.post("/signin", (req, res) => {
  const {user_id, password} = req.body;
  const user = users.find((user) => user.user_id === user_id && user.password === password);

  if (!user)
    return res.json({success: false, message: "Invalid credentials"});

  res.json({success: true, user: {user_id, name: user.name}});
});

// return posts
app.get("/posts", (req, res) => res.json(posts));

// update posts
app.post("/posts", (req, res) => {
  const {user_id, name, title, body} = req.body;

  const post = {id: newID++, user_id, name, title, body, date: new Date().toLocaleString(),};
  posts.unshift(post);
  res.json(post);
});

// edit post
app.put("/posts/:id", (req, res) => {
  const postId = Number(req.params.id);
  const {user_id, title, body} = req.body;

  const index = posts.findIndex((post) => post.id === postId);

  if (posts[index].user_id !== user_id)
    return res.json({error: "You can only edit your own posts"});

  posts[index] = {
    ...posts[index],
    title,
    body,
    date: new Date().toLocaleString(),
  };

  res.json(posts[index]);
});

// delete posts
app.delete("/posts/:id", (req, res) => {
  const postId = Number(req.params.id);
  const {user_id} = req.body;

  const post = posts.find((post) => post.id === postId);

  if (post.user_id !== user_id)
    return res.json({ error: "You can only delete your own posts" });

  posts = posts.filter((post) => post.id !== postId);
  res.json({success: true});
});

// start api server
app.listen(port, () => console.log(`Server running on localhost:${port}`));

import express from "express";

const app = express();


app.use(express.static('dist'));

app.get("/", (req, res) => {
  res.send("Server is running!");
});

app.get('/api/jokes', (req, res) => {
  const jokes = [
    {
      id: 1,
      title: 'A Joke',
      content:"Why don't scientists trust atoms? Because they make up everything!"
    },

    {
      id: 2,
      title: 'Another Joke',
      content:"Why don't scientists trust atoms? Because they make up everything!"
    }
  ];
  res.json(jokes);
});
          
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server at http://localhost:${port}`);
});

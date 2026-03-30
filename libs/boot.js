module.exports = app => {
  const port = app.get("port");

  return app.listen(port, () => {
    console.log(`Ntask API = porta ${port}`);
  });
};

module.exports = app => {
  const taskModel = app.models.task;

  app.get("/tasks", (req, res) => {
    taskModel.findAll({}, tasks => {
      res.json({ tasks });
    });
  });
};

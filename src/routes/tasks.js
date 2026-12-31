const express = require('express')
const TaskService = require('../services/TaskService')
const { branch } = require('../data')

const router = express.Router()
const taskService = new TaskService()

router.get('/', (req, res) => {
  const openTasks = taskService.getOpenTasks(branch)

  res.send(openTasks.map(task => ({
    title: task.title,
    status: task.status,
    priority: task.priority,
    assignedUsers: task.assignedUsers.map(user => user.name),
  })))
})

module.exports = router
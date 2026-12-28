const Task = require('../models/Task')
const TASK_STATUSES = require('../constants/task-statuses')

const PermissionService = require('./PermissionService')
const permissionService = new PermissionService()

class TaskService {
  createTask(actor, title, description, startTime, endTime, priority, selectedBranch) {
    if (permissionService.canManageBranch(actor, selectedBranch)) {
      const newTask = new Task(title, description, startTime, endTime, priority, selectedBranch, actor)
      selectedBranch.tasks.push(newTask)
      return newTask
    }

    console.log('You do not have permission to create a task for this branch.')
    return null
  }

  assignTask(actor, selectedTask, selectedUser) {

    if (!(permissionService.canManageBranch(actor,selectedTask.branch) && permissionService.canManageBranch(actor , selectedUser.branch))) {
      console.log('You do not have permission to assign this task.')
      return false
    }

    if (!selectedTask.assignedUsers.includes(selectedUser)) {
     selectedTask.assignedUsers.push(selectedUser)
}
    selectedTask.status = TASK_STATUSES.ASSIGNED

    if (!selectedUser.tasks.includes(selectedTask)) {
      selectedUser.tasks.push(selectedTask)
    }

    return true
  }
}

module.exports = TaskService

const ROLES = require('../constants/roles')
const Task = require('../models/Task')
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
    const isAdmin = actor.role === ROLES.ADMIN

    const isBranchManager =
      actor.role === ROLES.BRANCH_MANAGER && actor.branch === selectedUser.branch && actor.branch === selectedTask.branch

    if (!isAdmin && !isBranchManager) {
      console.log('You do not have permission to assign this task.')
      return false
    }

    selectedTask.assignedTo = selectedUser

    if (!selectedUser.tasks.includes(selectedTask)) {
      selectedUser.tasks.push(selectedTask)
    }

    return true
  }
}

module.exports = TaskService

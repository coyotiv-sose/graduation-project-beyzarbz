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

    if (selectedTask.status === TASK_STATUSES.COMPLETED) {
      console.log('Cannot assign a completed task.')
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

  unassignTask(actor, selectedTask, selectedUser) {
    if (!(permissionService.canManageBranch(actor, selectedTask.branch))){

      console.log('You do not have permission to unassign this task.')
      return false

    }

    if (selectedTask.status === TASK_STATUSES.COMPLETED) {
      console.log('Cannot unassign a completed task.')
      return false
    }

    if (!selectedTask.assignedUsers.includes(selectedUser)) {
      console.log('This user is not assigned to this task.')
      return false
    }

    selectedTask.assignedUsers = selectedTask.assignedUsers.filter(user => user !== selectedUser)
    selectedUser.tasks = selectedUser.tasks.filter(task => task !== selectedTask)

    if(selectedTask.assignedUsers.length === 0) {
      selectedTask.status = TASK_STATUSES.PENDING
    }

    return true 
  }

  getOpenTasks (branch) {

    return branch.tasks.filter(task => task.status !== TASK_STATUSES.COMPLETED) // Return tasks that are not completed
  
}
}
module.exports = TaskService

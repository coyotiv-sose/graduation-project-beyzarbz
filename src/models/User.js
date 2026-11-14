const TASK_STATUSES = require('../constants/task-statuses')
const ROLES = require('../constants/roles')
const Absence = require('./Absence')
const Availability = require('./Availability')

class User {
  constructor(name, role, branch) {
    this.name = name
    this.role = role
    this.branch = branch
    this.availableBranches = []
    this.tasks = []
    this.availabilities = []
    this.absences = []
  }

  createUser(name, role, branch) {
    if (this.role === ROLES.ADMIN) {
      const newUser = new User(name, role, branch)
      branch.users.push(newUser)
      return newUser
    }

    console.log('You do not have permission to create a user.')
    return null
  }

  completeTask(selectedTask) {
    if (selectedTask.assignedTo === this) {
      selectedTask.status = TASK_STATUSES.COMPLETED
    }
  }

  addAvailability(date, startTime, endTime, branches) {
    const newAvailability = new Availability(this, date, startTime, endTime, branches)
    this.availabilities.push(newAvailability)
    return newAvailability
  }

  addAbsence(type, startDate, endDate, reason) {
    const newAbsence = new Absence(this, type, startDate, endDate, reason)
    this.absences.push(newAbsence)
    return newAbsence
  }
}

module.exports = User

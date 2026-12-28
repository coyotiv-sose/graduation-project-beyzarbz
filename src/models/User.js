const TASK_STATUSES = require('../constants/task-statuses')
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


  completeTask(selectedTask) {
    if (selectedTask.assignedUsers.includes(this)) {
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

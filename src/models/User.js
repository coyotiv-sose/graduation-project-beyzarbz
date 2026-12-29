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
    this.shifts = []
  }


  completeTask(selectedTask) {

    if(selectedTask.status === TASK_STATUSES.COMPLETED) {
      return false
    }

    const isMyTask = selectedTask.assignedUsers.includes(this)

    const isBranchTask =
    selectedTask.assignedUsers.length === 0 && selectedTask.branch === this.branch

    if (!isMyTask && !isBranchTask) {
      console.log('You do not have permission to complete this task.')
      return false
    }

    selectedTask.status = TASK_STATUSES.COMPLETED
    selectedTask.completedBy = this

    return true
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

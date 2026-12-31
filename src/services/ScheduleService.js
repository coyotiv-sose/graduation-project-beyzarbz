const Shift = require('../models/Shift')
const PermissionService = require('./PermissionService')
const ABSENCE_STATUSES = require('../constants/absence-statuses')

class ScheduleService {
  constructor() {
    this.permissionService = new PermissionService()
  }

  createShift(actor, user, branch, date, startTime, endTime) {
    if (!this.permissionService.canManageBranch(actor, branch)) {
      console.log('You do not have permission to create a shift.')
      return null
    }


    const isAbsent = user.absences.some(absence =>  
        
        ABSENCE_STATUSES.APPROVED === absence.status &&
        date >= absence.startDate && date <= absence.endDate

    )

    if ( endTime <= startTime) {
        console.log('End time must be after start time.')
        return null
    }

    if ( isAbsent) {
        console.log('Cannot create shift for user who is absent on this date.')
        return null
    }

    const hasOverlap = user.shifts.some(shift =>
        shift.date === date &&
        ((startTime >= shift.startTime && startTime < shift.endTime) ||
        (endTime > shift.startTime && endTime <= shift.endTime) ||
        (startTime <= shift.startTime && endTime >= shift.endTime))
    )

    if (hasOverlap) {
        console.log('Cannot create overlapping shifts for the same user.')
        return null
    }

    const newShift = new Shift({ user, branch, date, startTime, endTime })
    branch.shifts.push(newShift)
    user.shifts.push(newShift)

    return newShift
  }
}

module.exports = ScheduleService
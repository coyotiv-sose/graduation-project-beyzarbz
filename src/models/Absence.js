const ABSENCE_STATUSES = require('../constants/absence-statuses')

class Absence {
  constructor(user, type, startDate, endDate, reason) {
    this.user = user
    this.type = type
    this.startDate = startDate
    this.endDate = endDate
    this.reason = reason
    this.status = ABSENCE_STATUSES.PENDING
  }
}

module.exports = Absence

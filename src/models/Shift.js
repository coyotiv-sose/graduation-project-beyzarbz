class Shift {
  constructor({ user, branch, date, startTime, endTime }) { // ← name yerine user
    this.user = user // ←
    this.branch = branch
    this.date = date
    this.startTime = startTime
    this.endTime = endTime
  }
}

module.exports = Shift
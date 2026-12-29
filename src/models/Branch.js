

class Branch {
  constructor(name, address) {
    this.name = name
    this.address = address
    this.tasks = []
    this.users = []
    this.shifts = []
  }
}

module.exports = Branch

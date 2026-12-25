const User = require('../models/User')
const PermissionService = require('./PermissionService')
const permissionService = new PermissionService()

class UserService {
  createUser(actor, name, role, branch) {
    if (!permissionService.isAdmin(actor)) {
      console.log('You do not have permission to create a user.')
      return null
    }
    const newUser = new User(name, role, branch)

    if (branch) {
      branch.users.push(newUser)
    }
    return newUser

  }
}

module.exports = UserService
const ROLES = require('../constants/roles')

class PermissionService {
  isAdmin(actor) {
    return actor.role === ROLES.ADMIN
  }

  canManageBranch(actor, branch) {
    if (this.isAdmin(actor)) {
      return true
    }

    return actor.role === ROLES.BRANCH_MANAGER && actor.branch === branch
  }
}

module.exports = PermissionService
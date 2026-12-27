
const ABSENCE_STATUSES = require('../constants/absence-statuses')
const PremissonService = require('./PermissionService')
const premissionServie = new PremissonService()

class AbsenceService {

approveAbsence(actor,absence) {
    
    // if premission dose not allow, return false

    if (!premissionServie.canManageBranch(actor, absence.user.branch) || actor === absence.user) { // Check if the actor has permission to manage the branch of the user requesting absence

        console.log('You do not have permission to approve this absence.')
        return false
    }

    if (absence.status !== ABSENCE_STATUSES.PENDING) {
        console.log('Only pending absences can be approved.')
        return false
    }


     absence.status = ABSENCE_STATUSES.APPROVED
     return true

}
}

module.exports = AbsenceService
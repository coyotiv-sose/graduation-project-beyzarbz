

const ROLES = require('./constants/roles')
const Branch = require('./models/Branch')
const User = require('./models/User')
const TaskService = require('./services/TaskService')
const UserService = require('./services/UserService')




const branch = new Branch('Kennys Vienna', 'Vienna Austria')
const admin = new User('Admin', ROLES.ADMIN, null)

const taskService = new TaskService()
const userService = new UserService()   

const beyza = userService.createUser(admin, 'Beyza', ROLES.BRANCH_MANAGER, branch)
const kevin = userService.createUser(admin, 'Kevin', ROLES.EMPLOYEE, branch)

const todo_1 = taskService.createTask (
    beyza,
    'Kitchen Check',
    'Check the kitchen for cleanliness and organization.',
    '08:00',
    '09:00',
    'high',
    branch
)   

const todo_2 = taskService.createTask (

    admin,
    'Inventory Check',
    'Check the inventory for stock levels and expiration dates.',
    '09:00',
    '10:00',
    'medium',
    branch
)

const assignedByBeyza = taskService.assignTask(beyza, todo_1, kevin)

module.exports = { branch, admin, beyza, kevin }
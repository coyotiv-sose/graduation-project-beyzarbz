const ROLES = require('./constants/roles')
const Branch = require('./models/Branch')
const User = require('./models/User')
const TaskService = require('./services/TaskService')
const UserService = require('./services/UserService')
const AbsenceService = require('./services/AbsenceService')
const ScheduleService = require('./services/ScheduleService')

const absenceService = new AbsenceService()
const scheduleService = new ScheduleService()

console.log('Gastro Ops')

// I have three main objekts : Branches, Users , Tasks

const branch = new Branch('Kennys Vienna', 'Vienna Austria')

const admin = new User('Admin', ROLES.ADMIN, null)
const taskService = new TaskService()
const userService = new UserService()

const beyza = userService.createUser(admin,'Beyza', ROLES.BRANCH_MANAGER, branch)
const kevin = userService.createUser(admin, 'Kevin', ROLES.EMPLOYEE, branch)

const branchTask = taskService.createTask(
  beyza,
  'Kitchen Check',
  'Check the kitchen for cleanliness and organization.',
  '08:00',
  '09:00',
  'high',
  branch
)

const branchTask2 = taskService.createTask(
  admin,
  'Inventory Check',
  'Check the inventory for stock levels and expiration dates.',
  '09:00',
  '10:00',
  'medium',
  branch
)

console.log(
  'Branch tasks:',
  branch.tasks.map(task => task.title)
)

//Assigning tasks to users
const assignedByBeyza = taskService.assignTask(beyza, branchTask, kevin)
const assignedByAdmin = taskService.assignTask(admin, branchTask2, beyza)
const assignedByKevin = taskService.assignTask(kevin, branchTask, beyza)

kevin.completeTask(branchTask)

const kevinAvailability = kevin.addAvailability('2026-09-01', '08:00', '16:00', [branch])
const beyzaAvailability = beyza.addAvailability('2026-09-01', '10:00', '18:00', [branch])

const kevinAbsence = kevin.addAbsence('vacation', '2026-09-05', '2026-09-07', 'Annual leave')
const beyzaAbsence = beyza.addAbsence('sick_leave', '2026-09-10', '2026-09-12', 'Flu')

console.log(assignedByBeyza === true)
console.log(assignedByAdmin === true)
console.log(assignedByKevin === false)

console.log(branchTask.assignedUsers.includes(kevin))
console.log(kevin.tasks.includes(branchTask))
console.log(branchTask.status === 'completed')

console.log(branchTask2.assignedUsers.includes(beyza))
console.log(beyza.tasks.includes(branchTask2))
console.log(beyza.absences.includes(beyzaAbsence))

// Absence approval
console.log(absenceService.approveAbsence(beyza, beyzaAbsence) ===  false) // kendi izni
console.log(absenceService.approveAbsence(beyza, kevinAbsence) === true) // şube yöneticisi
console.log(absenceService.rejectAbsence(admin, kevinAbsence) === false)  // zaten onaylandı
console.log(absenceService.rejectAbsence(admin, beyzaAbsence) === true)  // admin reddediyor
console.log(kevinAbsence.status === 'approved')
console.log(beyzaAbsence.status === 'rejected')

// Reassigning a task
taskService.assignTask(admin, branchTask2, kevin)
console.log(branchTask2.assignedUsers.includes(kevin))
console.log(kevin.tasks.includes(branchTask2))
console.log(beyza.tasks.includes(branchTask2))

// Unassigning a task
taskService.unassignTask(admin, branchTask2, kevin)
console.log(!branchTask2.assignedUsers.includes(kevin))
console.log(!kevin.tasks.includes(branchTask2))
console.log(beyza.tasks.includes(branchTask2))

// Unassigning a completed task
taskService.unassignTask(admin, branchTask, kevin)
console.log(branchTask.status === 'completed')

console.log (taskService.assignTask(admin, branchTask, beyza) === false) // completed task cannot be assigned

const dailyTask = taskService.createTask( beyza, 'Clean the kitchen', 'Daily cleaning', '08:00', '09:00', 'high', branch)
const graz = new Branch ('Kennys Graz', 'Graz Austria')
const lena = userService.createUser(admin, 'Lena', ROLES.EMPLOYEE, graz)

console.log(lena.completeTask(dailyTask) === false) // cannot complete task from another branch
console.log(kevin.completeTask(dailyTask) === true) 
console.log(dailyTask.status === 'completed')
console.log(kevin.completeTask(dailyTask) === false) // cannot complete already completed task

const openTasks = taskService.getOpenTasks(branch)
console.log(openTasks.map(task => task.title)) // should return tasks that are not completed
console.log (openTasks.length === 1) 
console.log(openTasks.includes(branchTask2) === true) // dailyTask is completed, should not be included
console.log(branch.tasks.length === 3)


const newShift = scheduleService.createShift(beyza, kevin, branch, '2026-09-01', '08:00', '16:00')
console.log(newShift !== null) // should be true, shift created successfully
console.log(branch.shifts.includes(newShift))// should be true, shift added to branch
console.log(kevin.shifts.includes(newShift)) // should be true, shift added to user

console.log(scheduleService.createShift(kevin, kevin, branch, '2026-09-01', '16:00', '00:00') === null)

console.log(newShift.date === '2026-09-01')

console.log(scheduleService.createShift(beyza, kevin, branch, '2026-09-06', '08:00', '16:00') === null) // Kevin is absent on this date

console.log(scheduleService.createShift(beyza, kevin, branch, '2026-09-01', '14:00', '20:00') === null) // Overlapping shift for Kevin on this date

console.log(scheduleService.createShift(beyza, kevin, branch, '2026-09-01', '16:00', '20:00') !== null) 

console.log(scheduleService.createShift(beyza, kevin, branch, '2026-09-02', '18:00', '02:00') === null) // End time is before start time
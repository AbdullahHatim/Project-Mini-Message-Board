const { Router } = require('express')
const { body } = require('express-validator')
const controller = require('../controllers/MessageController')

const indexRouter = Router()

const validateMessage = [
  body('name')
    .trim()
    .isLength({ min: 1, max: 20 })
    .withMessage('Name must be between 1 and 20 characters.'),
  body('message')
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage('Message must be between 1 and 200 characters.')
]

indexRouter.get('/', controller.getAllMessages)
indexRouter.get('/new', controller.showMessageForm)
indexRouter.post('/new', validateMessage, controller.createMessage)
indexRouter.get('/message/:messageId', controller.getMessageDetailsById)

module.exports = indexRouter

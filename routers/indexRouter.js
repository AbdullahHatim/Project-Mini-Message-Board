const { Router } = require('express')
const controller = require('../controllers/messageController')

const indexRouter = Router()

indexRouter.get('/', controller.getAllMessages)
indexRouter.get('/new', controller.showMessageForm)
indexRouter.post('/new', controller.createMessage)
indexRouter.get('/message/:messageId', controller.getMessageDetailsById)

module.exports = indexRouter

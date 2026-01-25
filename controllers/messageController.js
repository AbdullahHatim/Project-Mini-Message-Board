const { validationResult } = require('express-validator')
const { dateFormatter } = require('../functions/dateFormatter')
const model = require('../models/messages.model')

async function getAllMessages (req, res) {
  const messages = await model.getAllMessages()

  res.render('index', { messages, dateFormatter })
}

async function showMessageForm (req, res) {
  res.render('form', { errors: [], formData: {} })
}

async function createMessage (req, res) {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).render('form', {
      errors: errors.array(),
      formData: req.body
    })
  }

  const { name, message } = req.body
  await model.createMessage({ name, message })
  res.redirect('/')
}

async function getMessageDetailsById (req, res) {
  const { messageId } = req.params
  const message = await model.getMessageById(messageId * 1)
  res.render('messages/messageDetails', { message, dateFormatter })
}

module.exports = { getAllMessages, showMessageForm, createMessage, getMessageDetailsById }

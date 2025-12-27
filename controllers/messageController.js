const { dateFormatter } = require('../functions/dateFormatter')
const model = require('../models/messages.model')

async function getAllMessages (req, res) {
  const messages = await model.getAllMessages()

  res.render('index', { messages, dateFormatter })
}

async function showMessageForm (req, res) {
  res.render('form')
}

async function createMessage (req, res) {
  const { name, message } = req.body
  model.createMessage({ name, message })
  res.redirect('/')
}

async function getMessageDetailsById (req, res) {
  const { messageId } = req.params
  const message = await model.getMessageById(messageId * 1)
  res.render('messages/messageDetails', { message, dateFormatter })
}

module.exports = { getAllMessages, showMessageForm, createMessage, getMessageDetailsById }

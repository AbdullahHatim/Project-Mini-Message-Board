const messages = [
  {
    id: 0,
    text: 'Hi there!',
    user: 'Amando',
    added: new Date()
  },
  {
    id: 1,
    text: 'Hello World!',
    user: 'Charles',
    added: new Date()
  }
]

async function getMessageById (messageId) {
  const message = messages.find(message => message.id === messageId)
  return message
}

async function getAllMessages (messageId) {
  return messages
}

async function createMessage ({ name, message }) {
  const previousId = messages[messages.length - 1].id
  messages.push({ id: previousId + 1, text: message, user: name, added: new Date() })
}

module.exports = { getMessageById, getAllMessages, createMessage }

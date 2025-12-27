function dateFormatter (date) {
  const formatted = date.toLocaleString('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  })
  return formatted
}

module.exports = {
  dateFormatter
}

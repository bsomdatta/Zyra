// utils/messageTemplate.js
function getSOSMessage(senderName, locationLink) {
    return `🚨 SOS Alert 🚨\n\n${senderName} needs help!\n📍 Location: ${locationLink}\n\nPlease respond immediately.`;
}

module.exports = getSOSMessage;

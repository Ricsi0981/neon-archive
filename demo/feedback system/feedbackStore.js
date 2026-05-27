const codes = new Map();
const entries = [];
const CODE_TTL = 10 * 60 * 1000;

function generateCode(email) {
  const code = String(Math.floor(100000 + Math.random() * 900000));
  codes.set(email, {
    code,
    expires: Date.now() + CODE_TTL
  });
  return code;
}

function verifyCode(email, code) {
  const record = codes.get(email);
  if (!record) {
    return false;
  }

  const isValid = record.code === String(code) && record.expires > Date.now();
  if (isValid) {
    codes.delete(email);
  }

  return isValid;
}

function saveFeedback(entry) {
  entries.push(entry);
  return entry;
}

function getEntries() {
  return entries;
}

module.exports = {
  generateCode,
  verifyCode,
  saveFeedback,
  getEntries
};

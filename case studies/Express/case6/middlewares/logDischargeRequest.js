module.exports = function logDischargeRequest(req, res, next) {
  req.dischargeLog = [];
  req.dischargeLog.push({
    step: "requestReceived",
    time: new Date().toISOString()
  });
  next();
};

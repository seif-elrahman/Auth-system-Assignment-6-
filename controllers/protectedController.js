const dashboard = (req, res) => {
  res.status(200).json({
    message: ' Only accessible by authenticated users ',
    user: req.user,
  });
};

const admin = (req, res) => {
  res.status(200).json({
    message: 'Only accessible by admin ',
    user: req.user,
  });
};

module.exports = {
  dashboard,
  admin,
};

function requireAuth(req, res, next) {
    if (!req.session.user) {
        return res.status(401).json({
            success: false,
            message: 'ابتدا وارد حساب کاربری شوید.'
        });
    }

    next();
}

function requireAdmin(req, res, next) {
    if (!req.session.user || req.session.user.role !== 'admin') {
        return res.status(403).json({
            success: false,
            message: 'دسترسی غیرمجاز.'
        });
    }

    next();
}

module.exports = {
    requireAuth,
    requireAdmin
};

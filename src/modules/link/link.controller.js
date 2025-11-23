const service = require("./link.service");

class LinkController {
  async create(req, res, next) {
    try {
      const { target, code } = req.body;
      const result = await service.createLink(target, code);
      res.status(201).json(result);
    } catch (err) {
      next(err);
    }
  }

  async list(req, res, next) {
    try {
      res.json(await service.getAll());
    } catch (err) {
      next(err);
    }
  }

  async stats(req, res, next) {
    try {
      res.json(await service.getLinkStats(req.params.code));
    } catch (err) {
      next(err);
    }
  }

  async remove(req, res, next) {
    try {
      await service.deleteLink(req.params.code);
      res.json({ ok: true });
    } catch (err) {
      next(err);
    }
  }

  async redirect(req, res, next) {
    try {
      const target = await service.redirect(req.params.code);
      res.redirect(302, target);
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new LinkController();

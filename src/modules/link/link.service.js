const repo = require("./link.repository");
const isValidUrl = require("../../utils/validateUrl");
const generateCode = require("../../utils/generateCode");

class LinkService {
  
  async createLink(target, shortCode) {
    if (!isValidUrl(target)) {
      throw { status: 400, message: "Invalid URL" };
    }

    const finalCode = shortCode || generateCode(6);

    const CODE_REGEX = /^[A-Za-z0-9]{6,8}$/;
    if (!CODE_REGEX.test(finalCode)) {
      throw { 
        status: 400, 
        message: "Code must be alphanumeric and 6 to 8 characters long" 
      };
    }

    try {
      return await repo.create({
        shortCode: finalCode,
        target
      });
    } catch (err) {
      if (err.code === "P2002") {
        throw { status: 409, message: "Code already exists" };
      }

      console.error("DB Create Error:", err);
      throw { status: 500, message: "Database error" };
    }
  }

  async getAll() {
    return repo.findAll();
  }

  async getLinkStats(shortCode) {
    const link = await repo.findByCode(shortCode);
    if (!link) throw { status: 404, message: "Link not found" };
    return link;
  }

  async deleteLink(shortCode) {
    try {
      return await repo.delete(shortCode);
    } catch (err) {
      if (err.code === "P2025") {
        throw { status: 404, message: "Not found" };
      }
      throw { status: 500, message: "Database error" };
    }
  }

  async redirect(shortCode) {
    try {
      const link = await repo.incrementClick(shortCode);
      return link.target;
    } catch (err) {
      if (err.code === "P2025") {
        throw { status: 404, message: "Not found" };
      }

      console.error("Redirect DB Error:", err);
      throw { status: 500, message: "Database error" };
    }
  }
}

module.exports = new LinkService();

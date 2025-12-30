const TODO = require("@/models/task.model");

const getAll = async (req, res) => {
    const [rows] = await TODO.findAll();
    res.success(rows);
};

const getOne = async (req, res) => {
    const id = +req.params.id;
    const [rows] = await TODO.findOne(id);
    if (Number.isNaN(id)) {
        return res.error({ message: "Invalid id" });
    }
    if (rows.length === 0) {
        return res.error({
            message: `Resource not found ID ${id}`,
        });
    }
    res.success(rows);
};

const del = async (req, res) => {
    const id = +req.params.id;

    if (Number.isNaN(id)) {
        return res.error({
            message: "Invalid id",
        });
    }
    const [rows] = await TODO.destroy(id);

    if (rows.affectedRows === 0) {
        return res.error({
            message: `Resource not found ID ${id}`,
        });
    }
    return res.success({
        message: "Deleted successfully",
    });
};

const create = async (req, res) => {
    const { title } = req.body;
    if (title != undefined && (typeof title !== "string" || !title.trim())) {
        return res.error({
            message: "Invalid title",
        });
    }
    if (title === undefined) {
        return res.error({
            message: "Title is required",
        });
    }
    const trimTitle = title.trim();
    const [rows] = await TODO.create(trimTitle);
    return res.success({
        message: title.trim(),
    });
};

const update = async (req, res) => {
    const id = +req.params.id;
    const { title } = req.body;
    if (title != undefined && (typeof title !== "string" || !title.trim())) {
        return res.error({
            message: "Invalid title",
        });
    }
    if (title != undefined) {
        const [rows] = await TODO.update(id, title);
        if (rows.affectedRows === 0) {
            return res.error({
                message: `Resource not found ID ${id}`,
            });
        }
        return res.success({
            message: rows.affectedRows,
        });
    }
    return res.error({ message: "No data to update" });
};

module.exports = { getOne, getAll, update, del, create };

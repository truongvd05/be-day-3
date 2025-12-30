const { default: pool } = require("@/config/database");

const findAll = () => pool.query("SELECT * FROM todos");

const findOne = (id) => pool.query(`SELECT * FROM todos WHERE id = ${id}`);

const create = (taskData) =>
    pool.query(`INSERT INTO todos (title) VALUES ('${taskData}')`);

const update = (id, taskData) =>
    pool.query(`UPDATE todos SET title='${taskData}' WHERE id=${id}`);

const destroy = (id) => pool.query(`DELETE FROM todos WHERE id=${id}`);

module.exports = {
    findAll,
    findOne,
    create,
    update,
    destroy,
};


const Task = require('../models/taskModel');

const priorities = ['low', 'medium', 'high'];
const statuses = ['pending', 'in_progress', 'completed'];
const fields = ['title', 'description', 'dueDate', 'priority', 'status'];

function validate(body, partial = false) {
    const errors = [];
    const data = {};

    for (const field of fields) {
        if (body[field] !== undefined) data[field] = body[field];
    }

    if (!partial || 'title' in data) {
        if (typeof data.title !== 'string' || !data.title.trim())
            errors.push('Tiêu đề không được để trống');
        else data.title = data.title.trim();
    }

    if (!partial || 'description' in data) {
        if (typeof data.description !== 'string' || !data.description.trim())
            errors.push('Mô tả không được để trống');
        else data.description = data.description.trim();
    }

    if (!partial || 'dueDate' in data) {
        const d = data.dueDate;
        if (typeof d !== 'string' ||
            !/^\d{4}-\d{2}-\d{2}$/.test(d) ||
            Number.isNaN(Date.parse(d)) ||
            new Date(d).toISOString().slice(0, 10) !== d)
            errors.push('Thời hạn phải là ngày hợp lệ dạng YYYY-MM-DD');
    }

    if ((!partial || 'priority' in data) &&
        !priorities.includes(data.priority))
        errors.push('priority phải là low, medium hoặc high');

    if ((!partial || 'status' in data) &&
        !statuses.includes(data.status))
        errors.push('status phải là pending, in_progress hoặc completed');

    return { errors, data };
}

function serverError(res, error) {
    console.error(error);
    return res.status(500).json({ message: 'Lỗi máy chủ nội bộ' });
}

async function getAll(req, res) {
    try {
        const filter = {};

        if (req.query.status !== undefined) {
            if (!statuses.includes(req.query.status))
                return res.status(400).json({ message: 'Trạng thái không hợp lệ' });
            filter.status = req.query.status;
        }

        if (req.query.priority !== undefined) {
            if (!priorities.includes(req.query.priority))
                return res.status(400).json({ message: 'Mức ưu tiên không hợp lệ' });
            filter.priority = req.query.priority;
        }

        res.status(200).json(await Task.getAllTasks(filter));
    } catch (e) { serverError(res, e); }
}

async function getById(req, res) {
    try {
        const task = await Task.getTaskById(req.params.id);
        if (!task)
            return res.status(404).json({ message: 'Không tìm thấy công việc' });
        res.status(200).json(task);
    } catch (e) { serverError(res, e); }
}

async function create(req, res) {
    const { errors, data } = validate(req.body);
    if (errors.length)
        return res.status(400).json({ message: 'Dữ liệu không hợp lệ', errors });

    try {
        const task = await Task.createTask(data);
        res.status(201).json({ message: 'Tạo công việc thành công', task });
    } catch (e) { serverError(res, e); }
}

async function update(req, res) {
    const { errors, data } = validate(req.body, true);
    if (errors.length || !Object.keys(data).length)
        return res.status(400).json({
            message: 'Dữ liệu cập nhật không hợp lệ',
            errors: errors.length ? errors : ['Cần ít nhất một trường cập nhật']
        });

    try {
        const task = await Task.updateTask(req.params.id, data);
        if (!task)
            return res.status(404).json({ message: 'Không tìm thấy công việc' });
        res.status(200).json({ message: 'Cập nhật thành công', task });
    } catch (e) { serverError(res, e); }
}

async function remove(req, res) {
    try {
        const deleted = await Task.deleteTask(req.params.id);
        if (!deleted)
            return res.status(404).json({ message: 'Không tìm thấy công việc' });
        res.status(200).json({ message: 'Xóa công việc thành công' });
    } catch (e) { serverError(res, e); }
}

module.exports = { getAll, getById, create, update, remove };

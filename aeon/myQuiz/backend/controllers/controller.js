
import Questions from "../models/questionSchema.js";
import Results from "../models/resultSchema.js";
import { questions, answers } from "../database/data.js";


export async function getQuestions(req, res) {
    try {
        const q = await Questions.findOne(); 
        if (!q) return res.json([{ questions, answers }]); 
        res.json([q]); 
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}


export async function insertQuestions(req, res) {
    try {
        await Questions.deleteMany(); // clear old questions
        await Questions.create({ questions, answers });
        res.json({ msg: "Questions saved successfully!" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

/** DELETE /api/questions */
export async function dropQuestions(req, res) {
    try {
        await Questions.deleteMany();
        res.json({ msg: "Questions deleted successfully!" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

/** GET /api/result */
export async function getResult(req, res) {
    try {
        const r = await Results.find();
        res.json(r);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

/** POST /api/result */
export async function storeResult(req, res) {
    try {
        const { username, result, attempts, points, achived } = req.body;
        if (!username || !result) throw new Error("Data not provided");
        await Results.create({ username, result, attempts, points, achived });
        res.json({ msg: "Result saved successfully!" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

/** DELETE /api/result */
export async function dropResult(req, res) {
    try {
        await Results.deleteMany();
        res.json({ msg: "Results deleted successfully!" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

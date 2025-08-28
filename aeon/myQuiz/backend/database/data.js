// backend/database/data.js
const questions = [
    {
        id: 1,
        question: "What is the capital of Australia?",
        options: ['Canberra', 'Sydney', 'Melbourne']
    },
    {
        id: 2,
        question: "Who is known as the Father of the Nation in India?",
        options: ['Mahatma Gandhi', 'Jawaharlal Nehru', 'Sardar Patel']
    },
    {
        id: 3,
        question: "Which planet is known as the Red Planet?",
        options: ['Earth', 'Venus', 'Mars']
    },
    {
        id: 4,
        question: "Who wrote the Indian national anthem 'Jana Gana Mana'?",
        options: ['Rabindranath Tagore', 'Bankim Chandra Chatterjee', 'Allama Iqbal']
    },
    {
        id: 5,
        question: "What is the largest ocean in the world?",
        options: ['Pacific Ocean', 'Atlantic Ocean', 'Indian Ocean']
    }
];

const answers = [0, 0, 2, 0, 0];

export { questions, answers };

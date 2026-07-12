import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Tutorial from './models/Tutorial.js';
import Review from './models/Review.js';
import User from './models/User.js';
import Question from './models/Question.js';

// Function to generate dynamic quiz data based on tutorials list
const generateQuizData = (tutorialsList) => {
    const data = {};
    const topicsPerLang = ["Basics & Syntax", "Data Structures", "Functions & Scope", "Object Oriented", "Advanced Concepts"];

    tutorialsList.forEach(tut => {
        data[tut.id] = {};
        topicsPerLang.forEach(topic => {
            // Generate 10 questions per topic
            data[tut.id][topic] = Array.from({ length: 10 }, (_, i) => ({
                question: `${tut.title} - ${topic}: Question ${i + 1}?`,
                options: [
                    `Choice A for ${tut.title}`,
                    `Choice B for ${tut.title}`,
                    `Choice C for ${tut.title}`,
                    `Choice D for ${tut.title}`
                ],
                answer: Math.floor(Math.random() * 4) // random answer 0-3
            }));
        });
    });
    return data;
};

dotenv.config({ path: '../.env' });

const tutorials = [
    {
        id: "c",
        title: "C",
        playlist: "https://www.youtube.com/results?search_query=c+programming+playlist",
        questionsPath: "/questions/c",
    },
    {
        id: "cpp",
        title: "C++",
        playlist: "https://www.youtube.com/results?search_query=c%2B%2B+programming+playlist",
        questionsPath: "/questions/cpp",
    },
    {
        id: "java",
        title: "Java",
        playlist: "https://www.youtube.com/results?search_query=java+programming+playlist",
        questionsPath: "/questions/java",
    },
    {
        id: "python",
        title: "Python",
        playlist: "https://www.youtube.com/results?search_query=python+playlist",
        questionsPath: "/questions/python",

    },
    {
        id: "react",
        title: "React",
        playlist: "https://www.youtube.com/results?search_query=react+js+playlist",
        questionsPath: "/questions/react",
    },
    {
        id: "HTML",
        title: "HTML",
        playlist: "https://www.youtube.com/results?search_query=react+js+playlist",
        questionsPath: "/questions/HTML",
    },
    {
        id: "My-SQL",
        title: "My-SQL",
        playlist: "https://www.youtube.com/watch?v=KKgN_w71x3E&list=PLjVLYmrlmjGeyCPgdHL2vWmEGKxcpsC0E",
        questionsPath: "/questions/My-SQL",
    },
    {
        id: "Mongo-db",
        title: "Mongo-DB",
        playlist: "",
        questionsPath: "/questions/Mongo-db",
    },
    {
        id: "Node.js",
        title: "Node.js",
        playlist: "https://www.youtube.com/watch?v=AZzV3wZCvI4&list=PL78RhpUUKSwfeSOOwfE9x6l5jTjn5LbY3",
        questionsPath: "/questions/node.js",
    },
    {
        id: "DSA",
        title: "DSV",
        playlist: "https://www.youtube.com/watch?v=VTLCoHnyACE&list=PLfqMhTWNBTe137I_EPQd34TsgV6IO55pt",
        questionsPath: "/questions/DSA",
    },
    {
        id: "PHP",
        title: "PHP",
        playlist: "https://www.youtube.com/watch?v=V821daR3UcM",
        questionsPath: "/questions/PHP",
    },
    {
        id: "C#",
        title: "C#",
        playlist: "https://www.youtube.com/watch?v=9hJPzq4ntAE&list=PLImps_mlpW34-weJockr3FSw7UM5dStfg",
        questionsPath: "/questions/C#",
    },
    {
        id: "JavaScript",
        title: "JavaScript",
        playlist: "https://www.youtube.com/watch?v=ajdRvxDWH4w&list=PLGjplNEQ1it_oTvuLRNqXfz_v_0pq6unW",
        questionsPath: "/questions/JavaScript",
    },
];

const reviews = [
    {
        name: "Amit Sharma",
        profession: "Software Engineer",
        review:
            "This platform is very helpful for learning programming concepts in a simple and practical way.",
        more:
            "I use this website daily to practice Java and DSA questions. The UI is clean and easy to use.",
    },
    {
        name: "Neha Verma",
        profession: "Computer Science Student",
        review:
            "Amazing website for beginners. The tutorials and question sections are very well structured.",
        more:
            "I like the quiz section the most. It really helps in self-assessment before exams.",
    },
    {
        name: "Rahul Singh",
        profession: "Frontend Developer",
        review:
            "Great learning experience. The design and flow of content is very smooth.",
        more:
            "This site helped me revise JavaScript and React concepts quickly before interviews.",
    },
    {
        name: "Pooja Mehta",
        profession: "IT Trainer",
        review:
            "A very good platform for students to practice coding and improve logical skills.",
        more:
            "I recommend this website to my students for daily practice and revision.",
    },
];

const seedData = async () => {
    try {
        console.log('Connecting to MongoDB...');
        if (!process.env.MONGODB) {
            throw new Error('MONGODB environment variable is not defined');
        }
        await mongoose.connect(process.env.MONGODB);
        console.log('MongoDB Connected');

        // Clear existing data
        await Tutorial.deleteMany({});
        await Review.deleteMany({});
        // await User.deleteMany({}); // Optional: clear users if needed

        await Tutorial.insertMany(tutorials);
        await Review.insertMany(reviews);

        // Seed Questions
        await Question.deleteMany({});
        const questionsToInsert = [];

        // Generate quiz data dynamically for all tutorials
        const generatedQuizData = generateQuizData(tutorials);

        // Loop through dynamically generated quizData
        for (const [langId, topics] of Object.entries(generatedQuizData)) {
            for (const [topic, questions] of Object.entries(topics)) {
                questions.forEach(q => {
                    questionsToInsert.push({
                        language: lang,
                        topic: topic,
                        question: q.question,
                        options: q.options,
                        answer: q.answer
                    });
                });
            }
        }
        await Question.insertMany(questionsToInsert);
        console.log('Questions Seeded');

        // Check if admin exists and delete/recreate to ensure role is correct
        await User.deleteOne({ email: 'admin@example.com' });

        // Hash password
        const salt = await import('bcryptjs').then(m => m.default.genSalt(10));
        const hashedPassword = await import('bcryptjs').then(m => m.default.hash('admin123', salt));

        await User.create({
            name: 'Admin User',
            email: 'admin@example.com',
            password: hashedPassword,
            role: 'admin',
            profession: 'Site Administrator'
        });
        console.log('Admin User Created');

        console.log('Data Seeded Successfully');
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedData();

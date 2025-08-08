'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { v4 as uuidv4 } from 'uuid';
import { getLesson, submitAnswers } from '@/api';

export default function LessonPage() {
    const router = useRouter();
    const params = useParams();
    const lessonId = Number(params.id);
    const [lesson, setLesson] = useState<any>(null);
    const [answers, setAnswers] = useState<any>({});
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (lessonId) {
            getLesson(lessonId).then((data) => {
                setLesson(data);
                const saved = Cookies.get(`lesson-${lessonId}`);
                if (saved) {
                    setAnswers(JSON.parse(saved));
                }
            });
        }
    }, [lessonId]);

    const handleChange = (problemId: number, value: any) => {
        const updated = { ...answers, [problemId]: value };
        setAnswers(updated);
        Cookies.set(`lesson-${lessonId}`, JSON.stringify(updated), { expires: 1 });
    };

    const handleNext = () => {
        if (currentIndex < lesson.length - 1) {
            setCurrentIndex(currentIndex + 1);
        }
    };

    const handleBack = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    const handleSubmit = async () => {
        const payload = {
            attempt_id: uuidv4(),
            answers: Object.entries(answers).map(([problemId, answer]) =>
                typeof answer === 'number'
                    ? { problem_id: Number(problemId), option_id: answer }
                    : { problem_id: Number(problemId), value: answer }
            ),
        };
        const result = await submitAnswers(lessonId, payload);
        Cookies.remove(`lesson-${lessonId}`);
        router.push(`/result/${result.attempt_id}`);
    };

    if (!lesson) return <div className="p-4">Loading...</div>;

    const problem = lesson[currentIndex];
    const selected = answers[problem.id];
    const progress = ((currentIndex + 1) / lesson.length) * 100;

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#f3f4f6] p-4">
            <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-3xl text-center">

                {/* Progress bar */}
                <div className="w-full h-2 bg-gray-200 rounded-full mb-6 overflow-hidden">
                    <div
                        className="h-2 bg-gradient-to-r bg-green-500 transition-all duration-300"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                <h2 className="text-lg font-semibold text-gray-700 mb-1">
                    Question {currentIndex + 1} / {lesson.length}
                </h2>
                <p className="text-sm text-gray-500 mb-4">{lesson.title}</p>

                <div className="text-xl text-gray-800 font-medium mb-6">
                    {problem.question}
                </div>

                {/* Multiple Choice */}
                {problem.type === 'multiple_choice' ? (
                    <div className="grid grid-cols-2 gap-4 text-left">
                        {problem.options.map((opt: any, idx: number) => (
                            <button
                                key={opt.id}
                                onClick={() => handleChange(problem.id, opt.id)}
                                className={`flex items-center border rounded-xl py-4 px-3 font-medium shadow-sm transition-all duration-200
                                    ${selected === opt.id
                                        ? 'bg-gradient-to-r from-orange-100 to-orange-200 border-orange-500 text-orange-700 shadow-md'
                                        : 'bg-white hover:bg-gray-50 border-gray-300'}`}
                            >
                                <span className={`mr-3 font-bold w-6 h-6 flex items-center justify-center rounded-full 
                                    ${selected === opt.id ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-700'}`}>
                                    {String.fromCharCode(65 + idx)}
                                </span>
                                {opt.text}
                            </button>
                        ))}
                    </div>
                ) : (
                    // Input Type
                    <input
                        type="text"
                        value={selected || ''}
                        onChange={(e) => handleChange(problem.id, e.target.value)}
                        placeholder="Type your answer..."
                        className="w-full border border-gray-300 rounded-xl px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />
                )}

                {/* Navigation buttons */}
                <div className="flex justify-between mt-8">
                    <button
                        onClick={handleBack}
                        disabled={currentIndex === 0}
                        className="px-5 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg disabled:opacity-50 font-medium"
                    >
                        Back
                    </button>

                    {currentIndex === lesson.length - 1 ? (
                        <button
                            onClick={handleSubmit}
                            disabled={!selected}
                            className={`px-6 py-2 rounded-md font-semibold text-white 
                                bg-gradient-to-b from-orange-400 to-orange-500
                                hover:from-orange-500 hover:to-orange-600 
                                transition-all shadow-md
                                ${!selected ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            Submit
                        </button>
                    ) : (
                        <button
                            onClick={handleNext}
                            disabled={!selected}
                            className={`px-6 py-2 rounded-md font-semibold text-white
                                bg-gradient-to-b from-blue-400 to-blue-500
                                hover:from-blue-500 hover:to-blue-600 
                                transition-all shadow-md
                                ${!selected ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            Next
                        </button>
                    )}
                </div>

            </div>
        </div>
    );
}

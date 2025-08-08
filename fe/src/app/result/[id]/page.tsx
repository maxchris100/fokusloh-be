'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getSubmissionResult, getLessons } from '../../../api'; // pastikan path benar

export default function Result() {
    const params = useParams();
    const router = useRouter();
    const submissionId = params?.id as string;

    const [result, setResult] = useState<any>(null);
    const [lessons, setLessons] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (submissionId) {
            Promise.all([
                getSubmissionResult(submissionId),
                getLessons()
            ])
                .then(([resData, lessonsData]) => {
                    setResult(resData);
                    setLessons(lessonsData);
                })
                .finally(() => setLoading(false));
        }
    }, [submissionId]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen text-lg font-medium">
                Loading...
            </div>
        );
    }

    if (!result) {
        return (
            <div className="flex items-center justify-center min-h-screen text-lg font-medium">
                No result found.
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-green-100 to-green-200 p-6 flex flex-col items-center">
            <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md text-center">
                <h2 className="text-3xl font-bold mb-4 text-green-600">🎉 Great Job!</h2>
                <p className="text-gray-600 mb-6">You’ve completed the lesson!</p>

                <div className="space-y-3 text-lg">
                    <p className="bg-green-50 rounded-lg p-3 shadow-sm">
                        ✅ Correct Answers: <span className="font-bold">{result.correct_count}</span>
                    </p>
                    <p className="bg-yellow-50 rounded-lg p-3 shadow-sm">
                        ⭐ XP Earned: <span className="font-bold">{result.earned_xp}</span>
                    </p>
                    <p className="bg-blue-50 rounded-lg p-3 shadow-sm">
                        💎 Total XP: <span className="font-bold">{result.new_total_xp}</span>
                    </p>
                    <p className="bg-red-50 rounded-lg p-3 shadow-sm">
                        🔥 Streak: <span className="font-bold">{result.streak.current}</span> (Best: {result.streak.best})
                    </p>
                    <p className="bg-purple-50 rounded-lg p-3 shadow-sm">
                        📈 Lesson Progress: <span className="font-bold">{(result.lesson_progress * 100).toFixed(0)}%</span>
                    </p>
                </div>

                <div className="mt-6 flex flex-col gap-3">
                    <button
                        onClick={() => router.push('/')}
                        className="px-6 py-3 rounded-lg bg-green-500 text-white font-semibold hover:bg-green-600 transition"
                    >
                        Back to Home
                    </button>
                </div>
            </div>

            {/* Lesson List */}
            {lessons.length > 0 && (
                <div className="mt-8 w-full max-w-md">
                    <h3 className="text-lg font-bold mb-3 text-gray-700">📚 Try Another Lesson</h3>
                    <div className="grid gap-3">
                        {lessons.map((lesson) => (
                            <button
                                key={lesson.id}
                                onClick={() => router.push(`/lesson/${lesson.id}`)}
                                className="p-4 bg-white rounded-lg shadow hover:shadow-md transition flex justify-between items-center"
                            >
                                <span className="font-medium text-gray-800">{lesson.title}</span>
                                <span className="text-sm text-gray-500">Play</span>
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

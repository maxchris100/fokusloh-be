'use client';

import { useEffect, useState } from 'react';
import { getLessons } from '../../api';
import Link from 'next/link';

export default function HomeApp() {
    const [lessons, setLessons] = useState<any[]>([]);

    useEffect(() => {
        getLessons().then(setLessons);
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-b from-green-100 to-green-200 p-6">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold mb-6 text-green-700 flex items-center gap-2">
                    📚 Math Lessons
                </h1>

                {lessons.length === 0 ? (
                    <p className="text-gray-600">Loading lessons...</p>
                ) : (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {lessons.map((lesson) => (
                            <Link
                                href={`/lesson/${lesson.id}`}
                                key={lesson.id}
                                className="group bg-white rounded-2xl shadow-md p-5 hover:shadow-lg hover:-translate-y-1 transition transform"
                            >
                                <div className="flex flex-col h-full">
                                    <h2 className="text-lg font-semibold text-gray-800 mb-2 group-hover:text-green-600">
                                        {lesson.title}
                                    </h2>

                                    <div className="text-sm text-gray-500 mb-3">
                                        Progress: {(lesson.progress).toFixed(0)}%
                                    </div>

                                    {/* Progress bar */}
                                    <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                                        <div
                                            className="bg-green-500 h-2 rounded-full transition-all"
                                            style={{ width: `${(lesson.progress).toFixed(0)}%` }}
                                        ></div>
                                    </div>

                                    <div className="mt-auto flex justify-end">
                                        <span className="px-4 py-1 bg-green-500 text-white text-sm rounded-full group-hover:bg-green-600 transition">
                                            Play
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

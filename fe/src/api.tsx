const API_URL = 'http://localhost:3020/api/v1';

export const getLessons = () =>
    fetch(`${API_URL}/lessons`).then((res) => res.json());

export const getLesson = (id: number) =>
    fetch(`${API_URL}/problems/${id}`).then((res) => res.json());

export const submitAnswers = (lessonId: number, payload: any) =>
    fetch(`${API_URL}/submissions/${lessonId}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    }).then((res) => res.json());

export const getSubmissionResult = (submissionId: string) =>
    fetch(`${API_URL}/submissions/${submissionId}/result`)
        .then((res) => {
            if (!res.ok) {
                throw new Error('Failed to fetch submission result');
            }
            return res.json();
        });

export const getProfile = () =>
    fetch(`${API_URL}/users`).then((res) => res.json());

'use client';

import { useEffect, useState } from 'react';
import { getProfile } from '../../api';

export default function Profile() {
    const [profile, setProfile] = useState<any>(null);

    useEffect(() => {
        getProfile().then(setProfile);
    }, []);

    if (!profile) return <div>Loading profile...</div>;

    return (
        <div className="p-4">
            <h1 className="text-xl font-bold">👤 Your Stats</h1>
            <p className="mt-2">Total XP: {profile?.totalXp}</p>
            <p>Streak: {profile?.streak?.current} 🔥 (Best: {profile?.streak?.best})</p>
            <p>Progress: {((profile?.progress ?? 0) * 100).toFixed(0)}%</p>
        </div>
    );
}

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { auth } from "@/lib/firebase"; 
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useRouter } from "next/navigation";

// এই দুটি ফাইল যদি আপনার components ফোল্ডারে না থাকে, তবে আপাতত নিচের ২ লাইন কমেন্ট (//) করে রাখতে পারেন
// import Navbar from '../components/Navbar';
// import MobileNav from '../components/MobileNav';

export default function Dashboard() {
  const [currentClass, setCurrentClass] = useState('class-6');
  const [curriculum, setCurriculum] = useState(null);
  const [user, setUser] = useState(null);
  const router = useRouter();

  // ইউজার লগইন আছে কি না তা চেক করা
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        router.push("/"); 
      }
    });
    return () => unsubscribe();
  }, [router]);

  // ডামি ডাটা লোড করা (আপনার curriculum.json থাকলে সেটি থেকে আসবে)
  useEffect(() => {
    // আপাতত একটি স্যাম্পল ডাটা দিচ্ছি যাতে ডিজাইন দেখতে পান
    const sampleData = {
      classes: [
        {
          id: 'class-6',
          nameBn: 'ষষ্ঠ শ্রেণী',
          subjects: [
            { id: 'math', nameBn: 'গণিত', color: 'blue', chapters: [1, 2, 3] },
            { id: 'science', nameBn: 'বিজ্ঞান', color: 'green', chapters: [1, 2] },
            { id: 'english', nameBn: 'ইংরেজি', color: 'purple', chapters: [1, 2, 3, 4] }
          ]
        }
      ]
    };
    setCurriculum(sampleData);
  }, []);

  // লগআউট ফাংশন
  const handleLogout = async () => {
    await signOut(auth);
    router.push("/");
  };

  const selectedClassData = curriculum?.classes?.find(c => c.id === currentClass);

  if (!user) return <div className="min-h-screen flex items-center justify-center">লোডিং...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="bg-white border-b p-4 flex justify-between items-center shadow-sm">
        <h1 className="text-xl font-bold text-blue-600">শিক্ষা অ্যাপ</h1>
        <div className="flex items-center gap-4">
            <select
              value={currentClass}
              onChange={(e) => setCurrentClass(e.target.value)}
              className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg font-semibold outline-none"
            >
              <option value="class-6">ষষ্ঠ শ্রেণী</option>
              <option value="class-7">সপ্তম শ্রেণী</option>
              <option value="class-8">অষ্ঠম শ্রেণী</option>
            </select>
            <button 
                onClick={handleLogout} 
                className="bg-red-500 text-white px-4 py-1 rounded-lg hover:bg-red-600 transition"
            >
                লগআউট
            </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {selectedClassData?.nameBn || 'ড্যাশবোর্ড'}
          </h1>
          <p className="text-gray-600">স্বাগতম! আপনার নম্বর: {user.phoneNumber}</p>
        </div>

        {selectedClassData?.subjects && selectedClassData.subjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {selectedClassData.subjects.map((subject) => (
              <SubjectCard key={subject.id} subject={subject} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl p-12 text-center shadow-md">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">কোনো বিষয় নেই</h3>
            <p className="text-gray-600">শীঘ্রই নতুন বিষয় যুক্ত করা হবে।</p>
          </div>
        )}
      </div>
    </div>
  );
}

function SubjectCard({ subject }) {
    const colorClasses = {
        blue: 'from-blue-400 to-blue-600',
        green: 'from-green-400 to-green-600',
        purple: 'from-purple-400 to-purple-600',
        orange: 'from-orange-400 to-orange-600',
        red: 'from-red-400 to-red-600',
    };
    
    const bgColor = colorClasses[subject.color] || colorClasses.blue;
    
    return (
        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group">
            <div className={`h-32 bg-gradient-to-br ${bgColor} flex items-center justify-center relative overflow-hidden`}>
                <svg className="w-16 h-16 text-white opacity-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
            </div>
            <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{subject.nameBn}</h3>
                <p className="text-gray-600 text-sm mb-4">{subject.chapters?.length || 0} টি অধ্যায়</p>
                <div className="flex items-center text-blue-600 font-semibold group-hover:gap-2 transition-all">
                    <span>শুরু করুন</span>
                    <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </div>
            </div>
        </div>
    );
}
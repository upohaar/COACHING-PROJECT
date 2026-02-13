'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import 'katex/dist/katex.min.css';

// Dynamically import react-katex to avoid SSR issues
const InlineMath = dynamic(() => import('react-katex').then(mod => mod.InlineMath), { ssr: false });
const BlockMath = dynamic(() => import('react-katex').then(mod => mod.BlockMath), { ssr: false });

export default function LearningView({ lesson }) {
  const [activeStep, setActiveStep] = useState(0);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    // TODO: Save to localStorage or API
    const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
    if (!isBookmarked) {
      bookmarks.push(lesson.id);
      localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    } else {
      const filtered = bookmarks.filter(id => id !== lesson.id);
      localStorage.setItem('bookmarks', JSON.stringify(filtered));
    }
  };

  if (!lesson) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-4 pb-24 md:pb-8">
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {lesson.titleBn || lesson.title}
          </h1>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {lesson.duration}
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {lesson.steps?.length || 0} Steps
            </span>
          </div>
        </div>

        {/* Bookmark Button */}
        <button
          onClick={handleBookmark}
          className={`p-3 rounded-full transition-all ${
            isBookmarked
              ? 'bg-blue-100 text-blue-600'
              : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
          }`}
        >
          <svg
            className="w-6 h-6"
            fill={isBookmarked ? 'currentColor' : 'none'}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
            />
          </svg>
        </button>
      </div>

      {/* Video Player */}
      <div className="mb-8">
        <div className="aspect-video bg-gray-900 rounded-xl overflow-hidden shadow-2xl">
          <iframe
            src={lesson.videoUrl}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>

      {/* Step-by-Step Solutions */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-4">
          <h2 className="text-xl font-bold text-white">ধাপে ধাপে সমাধান</h2>
        </div>

        {/* Step Navigation */}
        <div className="flex overflow-x-auto p-4 gap-2 border-b bg-gray-50">
          {lesson.steps?.map((step, index) => (
            <button
              key={index}
              onClick={() => setActiveStep(index)}
              className={`px-4 py-2 rounded-lg font-semibold whitespace-nowrap transition-all ${
                activeStep === index
                  ? 'bg-blue-500 text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              Step {step.stepNumber}
            </button>
          ))}
        </div>

        {/* Step Content */}
        <div className="p-6">
          {lesson.steps?.[activeStep] && (
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-gray-900">
                {lesson.steps[activeStep].titleBn || lesson.steps[activeStep].title}
              </h3>
              
              <p className="text-gray-700 text-lg leading-relaxed">
                {lesson.steps[activeStep].contentBn || lesson.steps[activeStep].content}
              </p>

              {/* Math Rendering */}
              {lesson.steps[activeStep].latex && (
                <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
                  <BlockMath math={lesson.steps[activeStep].latex} />
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6">
                <button
                  onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                  disabled={activeStep === 0}
                  className="flex items-center gap-2 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  আগের ধাপ
                </button>

                <button
                  onClick={() => setActiveStep(Math.min(lesson.steps.length - 1, activeStep + 1))}
                  disabled={activeStep === lesson.steps.length - 1}
                  className="flex items-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-600 transition-colors"
                >
                  পরের ধাপ
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Self-Check Quiz Button */}
      {lesson.quiz && lesson.quiz.questions?.length > 0 && (
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                নিজেকে যাচাই করুন
              </h3>
              <p className="text-gray-600">
                {lesson.quiz.questions.length}টি প্রশ্ন দিয়ে আপনার জ্ঞান পরীক্ষা করুন
              </p>
            </div>
            <button
              onClick={() => setShowQuiz(!showQuiz)}
              className="px-6 py-3 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition-colors shadow-md hover:shadow-lg"
            >
              {showQuiz ? 'লুকান' : 'কুইজ শুরু করুন'}
            </button>
          </div>

          {/* Quiz Component */}
          {showQuiz && (
            <div className="mt-6 bg-white rounded-lg p-6 border border-gray-200">
              <QuizComponent quiz={lesson.quiz} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// Simple Quiz Component
function QuizComponent({ quiz }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswer = (index) => {
    setSelectedAnswer(index);
  };

  const handleNext = () => {
    if (selectedAnswer === quiz.questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
  };

  if (showResult) {
    return (
      <div className="text-center py-8">
        <div className="text-6xl mb-4">
          {score === quiz.questions.length ? '🎉' : score >= quiz.questions.length / 2 ? '👍' : '📚'}
        </div>
        <h3 className="text-2xl font-bold mb-2">কুইজ সম্পন্ন!</h3>
        <p className="text-xl text-gray-700 mb-6">
          আপনার স্কোর: <span className="font-bold text-blue-600">{score}/{quiz.questions.length}</span>
        </p>
        <button
          onClick={resetQuiz}
          className="px-6 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600"
        >
          আবার চেষ্টা করুন
        </button>
      </div>
    );
  }

  const question = quiz.questions[currentQuestion];

  return (
    <div>
      <div className="mb-4">
        <span className="text-sm text-gray-500">
          প্রশ্ন {currentQuestion + 1} / {quiz.questions.length}
        </span>
      </div>

      <h4 className="text-lg font-bold mb-4">
        {question.questionBn || question.question}
      </h4>

      <div className="space-y-3 mb-6">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswer(index)}
            className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
              selectedAnswer === index
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            {question.optionsBn?.[index] || option}
          </button>
        ))}
      </div>

      <button
        onClick={handleNext}
        disabled={selectedAnswer === null}
        className="w-full px-6 py-3 bg-blue-500 text-white rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-600 transition-colors"
      >
        {currentQuestion < quiz.questions.length - 1 ? 'পরের প্রশ্ন' : 'ফলাফল দেখুন'}
      </button>
    </div>
  );
}

'use client'

import { useState } from 'react'
import Link from 'next/link'
import { DashboardLayout } from '@/components/DashboardLayout'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Clock, Zap, CheckCircle2 } from 'lucide-react'

export default function QuizPage({ params }: { params: { id: string } }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: string }>({})
  const [quizSubmitted, setQuizSubmitted] = useState(false)

  const quiz = {
    title: 'React Hooks Mastery Quiz',
    course: 'React Advanced Patterns',
    duration: 15,
    questions: [
      {
        id: 1,
        question: 'What is the primary purpose of the useEffect hook?',
        options: [
          'To manage component state',
          'To perform side effects in functional components',
          'To handle component rendering',
          'To manage component props'
        ],
        correctAnswer: 'To perform side effects in functional components'
      },
      {
        id: 2,
        question: 'Which rule about Hooks is most important?',
        options: [
          'Hooks can be called conditionally',
          'Hooks should be called at the top level',
          'Hooks can be called in any order',
          'Hooks must be called in classes'
        ],
        correctAnswer: 'Hooks should be called at the top level'
      },
      {
        id: 3,
        question: 'What does the dependency array in useEffect do?',
        options: [
          'It stores component state',
          'It specifies when the effect should run',
          'It handles component rendering',
          'It manages component props'
        ],
        correctAnswer: 'It specifies when the effect should run'
      },
      {
        id: 4,
        question: 'How do you create a custom hook?',
        options: [
          'By using the createHook function',
          'By importing hooks from React',
          'By creating a function that uses hooks',
          'By extending the Hook class'
        ],
        correctAnswer: 'By creating a function that uses hooks'
      },
      {
        id: 5,
        question: 'What is the purpose of useCallback?',
        options: [
          'To handle callbacks in components',
          'To memoize callback functions',
          'To manage component state',
          'To handle component rendering'
        ],
        correctAnswer: 'To memoize callback functions'
      },
    ]
  }

  const handleSelectAnswer = (option: string) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion]: option
    })
  }

  const handleNextQuestion = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true)
  }

  const question = quiz.questions[currentQuestion]
  const correctCount = Object.entries(selectedAnswers).filter(
    ([index, answer]) => answer === quiz.questions[parseInt(index)].correctAnswer
  ).length

  if (quizSubmitted) {
    return (
      <DashboardLayout userRole="student" userName="Sarah">
        <div className="max-w-2xl mx-auto">
          <div className="rounded-lg border border-border bg-card p-12 text-center">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-3xl font-bold mb-3">Quiz Submitted!</h1>
            <p className="text-lg text-muted-foreground mb-6">
              You scored <span className="font-bold text-primary">{correctCount}/{quiz.questions.length}</span>
            </p>
            <div className="bg-primary/5 rounded-lg p-6 mb-8">
              <p className="text-sm text-muted-foreground mb-2">You earned</p>
              <div className="flex items-center justify-center gap-2 text-3xl font-bold">
                <Zap className="h-8 w-8 text-primary" />
                <span>{correctCount * 50} XP</span>
              </div>
            </div>
            <div className="space-y-3">
              <Button asChild className="w-full bg-primary hover:bg-primary/90">
                <Link href={`/courses/${params.id}/learn`}>Continue Learning</Link>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <Link href="/dashboard">Back to Dashboard</Link>
              </Button>
            </div>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout userRole="student" userName="Sarah">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href={`/courses/${params.id}/learn`} className="inline-flex items-center gap-2 text-sm text-primary hover:underline mb-4">
            <ArrowLeft className="h-4 w-4" />
            Back to Course
          </Link>
          <h1 className="text-3xl font-bold mb-2">{quiz.title}</h1>
          <p className="text-muted-foreground">{quiz.course}</p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium">Question {currentQuestion + 1} of {quiz.questions.length}</span>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>{quiz.duration} minutes remaining</span>
            </div>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <div className="rounded-lg border border-border bg-card p-8 mb-8">
          <h2 className="text-xl font-semibold mb-6">{question.question}</h2>

          {/* Answer Options */}
          <div className="space-y-3 mb-8">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswers[currentQuestion] === option
              const isCorrect = option === question.correctAnswer
              const showFeedback = false // Only show after submission

              return (
                <button
                  key={index}
                  onClick={() => handleSelectAnswer(option)}
                  className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                    isSelected
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50 hover:bg-card/50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center mt-0.5 ${
                      isSelected ? 'border-primary bg-primary' : 'border-muted-foreground'
                    }`}>
                      {isSelected && <div className="w-2 h-2 bg-white rounded-full" />}
                    </div>
                    <span className="text-foreground">{option}</span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Question Counter */}
          <div className="grid grid-cols-5 gap-2 mb-8">
            {quiz.questions.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentQuestion(index)}
                className={`aspect-square rounded-lg font-medium text-sm transition-all ${
                  index === currentQuestion
                    ? 'bg-primary text-primary-foreground'
                    : selectedAnswers[index]
                      ? 'bg-primary/20 text-primary'
                      : 'bg-muted text-muted-foreground'
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex gap-3">
          <Button
            onClick={handlePreviousQuestion}
            disabled={currentQuestion === 0}
            variant="outline"
          >
            ← Previous
          </Button>

          {currentQuestion === quiz.questions.length - 1 ? (
            <Button
              onClick={handleSubmitQuiz}
              className="ml-auto bg-primary hover:bg-primary/90"
            >
              Submit Quiz
            </Button>
          ) : (
            <Button
              onClick={handleNextQuestion}
              className="ml-auto bg-primary hover:bg-primary/90"
            >
              Next →
            </Button>
          )}
        </div>

        {/* Info */}
        <p className="mt-6 text-xs text-muted-foreground text-center">
          ✓ Answered {Object.keys(selectedAnswers).length}/{quiz.questions.length} questions
        </p>
      </div>
    </DashboardLayout>
  )
}

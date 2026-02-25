'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';

export default function Home() {
  const features = [
    'Create, edit, and delete tasks',
    'Organize with status tracking',
    'Search and filter tasks',
    'Secure authentication',
    'Responsive design',
    'Real-time updates',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Navigation */}
      <nav className="flex justify-between items-center p-6 max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-indigo-600">Task Manager</h1>
        <div className="space-x-4">
          <Link href="/login">
            <Button variant="outline">Sign In</Button>
          </Link>
          <Link href="/register">
            <Button>Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-5xl font-bold text-gray-900 mb-6">
          Manage Your Tasks Efficiently
        </h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          A modern, secure task management application built with Next.js, MongoDB, and cutting-edge security practices.
        </p>
        <div className="flex gap-4 justify-center mb-20">
          <Link href="/register">
            <Button size="lg" className="px-8">
              Create Free Account
            </Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="outline" className="px-8">
              Sign In
            </Button>
          </Link>
        </div>

        {/* Features */}
        <Card className="bg-white/50 backdrop-blur border-0 shadow-xl">
          <CardContent className="p-12">
            <h3 className="text-2xl font-bold mb-8 text-gray-900">Features</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map(feature => (
                <div key={feature} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700 font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Tech Stack Info */}
        <div className="mt-20 p-6 bg-white/30 backdrop-blur rounded-lg border border-white/20">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Built With</h3>
          <p className="text-gray-700">
            Next.js 13 • MongoDB • JWT Authentication • Bcrypt Password Hashing • AES Encryption •
            TypeScript • Tailwind CSS • Zod Validation
          </p>
        </div>
      </div>
    </div>
  );
}

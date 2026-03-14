import React from 'react';

export default function SimpleHome() {
  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-electric mb-4">
          TRINTZ
        </h1>
        <p className="text-xl text-muted-foreground mb-8">
          Welcome to the future of AI integration
        </p>
        <div className="space-y-4">
          <div className="bg-card p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-2">React is Working!</h2>
            <p className="text-muted-foreground">
              If you can see this page, React is loading properly.
            </p>
          </div>
          <div className="bg-card p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-2">Server Status</h2>
            <p className="text-green-500">✅ Server running on port 5173</p>
          </div>
        </div>
      </div>
    </div>
  );
} 
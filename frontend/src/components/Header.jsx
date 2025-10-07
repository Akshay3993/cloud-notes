import React from 'react';

export default function Header() {
  return (
    <header className="animated-gradient text-white shadow-sm">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Cloud Notes</h1>
        <p className="opacity-90 mt-1">Fast, simple notes on DynamoDB</p>
      </div>
    </header>
  );
}



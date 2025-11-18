import { SignUpButton } from '@clerk/nextjs';

export default function Home() {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to the App</h1>
      <p className="text-lg text-gray-700 mb-6">
        Sign up to get started.
      </p>
      <SignUpButton mode="modal">
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
          Sign Up
        </button>
      </SignUpButton>
    </div>
  );
}
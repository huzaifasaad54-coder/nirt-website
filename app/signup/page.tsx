"use client";

export default function SignupPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = "/login";
  };

  return (
    <main className="min-h-screen bg-[#1A120F] flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#2B1F19]/80 p-8">

        <h1 className="text-4xl font-bold text-white">
          Create Account
        </h1>

        <p className="mt-2 text-neutral-400">
          Join Royalty Is Nutritial.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">

          <input
            type="text"
            placeholder="Full name"
            className="w-full rounded-xl bg-[#1A120F] p-4 text-white"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-xl bg-[#1A120F] p-4 text-white"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-xl bg-[#1A120F] p-4 text-white"
          />

          <button
            type="submit"
            className="w-full rounded-xl bg-[#D7A17B] py-4 font-bold text-black"
          >
            Create Account
          </button>

        </form>

        <p className="mt-6 text-center text-neutral-400">
          Already have an account?{" "}
          <a href="/login" className="text-[#D7A17B]">
            Login
          </a>
        </p>

      </div>
    </main>
  );
}
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast"; // ✅ import toast

export default function CreateEventPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [error, setError] = useState("");

  const validate = (): boolean => {
    if (!title.trim()) {
      setError("Title is required.");
      return false;
    }
    if (!/\p{Emoji}$/u.test(title)) {
      setError("Title must end with at least one emoji.");
      return false;
    }
    if (!date) {
      setError("Date is required.");
      return false;
    }
    if (!location.trim()) {
      setError("Location is required.");
      return false;
    }
    setError("");
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const newEvent = {
      title,
      description,
      date,
      location: location.toUpperCase(),
    };

    const res = await fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newEvent),
    });

    if (res.ok) {
      toast.success("Event created successfully! 🎉"); // ✅ show toast
      setTitle("");
      setDescription("");
      setDate("");
      setLocation("");

      // redirect after 2 seconds
      // setTimeout(() => {
        router.push("/");
      // }, 2000);
    } else {
      toast.error("Failed to create event."); // ✅ show error toast
    }
  };

  return (
    <main className="max-w-lg mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Create Event</h1>

      {error && <p className="text-red-500 mb-4 font-medium">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium mb-1">Title *</label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="w-full p-2 border rounded-xl"
            placeholder="Event title with emoji at the end 🎉"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Description</label>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            className="w-full p-2 border rounded-xl"
            placeholder="Event description"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Date *</label>
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            className="w-full p-2 border rounded-xl"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Location *</label>
          <input
            type="text"
            value={location}
            onChange={e => setLocation(e.target.value)}
            className="w-full p-2 border rounded-xl"
            placeholder="City or Online"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700"
        >
          Create Event
        </button>
      </form>
    </main>
  );
}

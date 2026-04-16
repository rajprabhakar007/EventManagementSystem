
import React, { useState } from "react";
import axiosInstance from "../api/axios";

const categories = ["Technology", "Business", "Music", "Education"];

const CreateEvent = () => {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    price: 100,
    date: "",
    time: "",
    location: "",
    capacity: 50,
    description: "",
  });

  const [image, setImage] = useState(null);

  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  
  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault();

    
    if (!formData.title.trim()) {
      alert("Event title is required");
      return;
    }

    if (!formData.category) {
      alert("Please select a category");
      return;
    }

    if (!formData.date || !formData.time) {
      alert("Please select date and time");
      return;
    }

    if (!formData.location.trim()) {
      alert("Location is required");
      return;
    }

    if (formData.capacity <= 0) {
      alert("Capacity must be greater than 0");
      return;
    }

    if (formData.price < 0) {
      alert("Price must be valid");
      return;
    }

    if (!image) {
      alert("Event image is required");
      return;
    }

    try {
      const data = new FormData();

      data.append("title", formData.title);
      data.append("category", formData.category);
      data.append("description", formData.description);
      data.append("location", formData.location);
      data.append("time", formData.time);

      
      const dateTime = new Date(
        `${formData.date}T${formData.time}`
      ).toISOString();

      data.append("date", dateTime);

      data.append("price", Number(formData.price));
      data.append("totalSeats", Number(formData.capacity));

      
      data.append("image", image);

      console.log("Sending FormData...");

      
      const res = await axiosInstance.post(
        "/events/createEvent",
        data
      );

      alert("Event created successfully!");

      
      setFormData({
        title: "",
        category: "",
        price: 100,
        date: "",
        time: "",
        location: "",
        capacity: 50,
        description: "",
      });

      setImage(null);

    } catch (error) {
      console.error(error);

      const message =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";

      alert(message);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">

      {/* HEADER */}
      <h1 className="text-3xl font-bold mb-1">Host a New Event</h1>
      <p className="text-gray-500 mb-6">
        Fill in the details below to reach your audience.
      </p>

      {/* EVENT IDENTITY */}
      <div className="bg-white rounded-2xl shadow p-6 mb-6">
        <h2 className="text-lg font-semibold">Event Identity</h2>
        <p className="text-gray-500 text-sm mb-4">
          What is your event about?
        </p>

        <div className="space-y-4">

          {/* TITLE */}
          <input
            type="text"
            name="title"
            placeholder="e.g. Annual Design Conference 2024"
            value={formData.title}
            onChange={handleChange}
            className="w-full bg-gray-100 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* IMAGE */}
          <div>
            <label className="text-sm text-gray-600 mb-1 block">
              Event Image
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full bg-gray-100 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <p className="text-xs text-gray-500 mt-1">
              Upload banner for your event
            </p>
          </div>

          {/* CATEGORY + PRICE */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full bg-gray-100 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat}>{cat}</option>
              ))}
            </select>

            <div>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className="w-full bg-gray-100 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-xs text-gray-500 mt-1">
                Price (in INR)
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* DESCRIPTION */}
      <div className="bg-white rounded-2xl shadow p-6 mb-6">
        <h2 className="text-lg font-semibold">Description</h2>
        <p className="text-gray-500 text-sm mb-4">
          Tell people more about your event.
        </p>

        <textarea
          name="description"
          rows="4"
          placeholder="Write details about your event..."
          value={formData.description}
          onChange={handleChange}
          className="w-full bg-gray-100 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* WHERE & WHEN */}
      <div className="bg-white rounded-2xl shadow p-6 mb-6">
        <h2 className="text-lg font-semibold">Where & When</h2>
        <p className="text-gray-500 text-sm mb-4">
          Logistics and venue details.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {/* DATE */}
          <div>
            <label className="text-sm text-gray-600 mb-1 block">
              Date
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full bg-gray-100 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* TIME */}
          <div>
            <label className="text-sm text-gray-600 mb-1 block">
              Start Time
            </label>
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              className="w-full bg-gray-100 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* LOCATION */}
          <div className="md:col-span-2">
            <label className="text-sm text-gray-600 mb-1 block">
              Location / Venue
            </label>
            <input
              type="text"
              name="location"
              placeholder="Enter address or 'Virtual'"
              value={formData.location}
              onChange={handleChange}
              className="w-full bg-gray-100 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* CAPACITY */}
          <div className="md:col-span-2">
            <label className="text-sm text-gray-600 mb-1 block">
              Max Capacity
            </label>
            <input
              type="number"
              name="capacity"
              value={formData.capacity}
              onChange={handleChange}
              className="w-full bg-gray-100 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

        </div>
      </div>

      {/* BUTTONS */}
      <div className="flex flex-col sm:flex-row justify-end gap-3">

        <button
          type="button"
          className="px-6 py-3 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
        >
          Cancel
        </button>

        <button
          onClick={handleSubmit}
          className="px-6 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
        >
          Create Event
        </button>

      </div>

    </div>
  );
};

export default CreateEvent;


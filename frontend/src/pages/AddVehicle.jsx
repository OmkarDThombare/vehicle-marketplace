import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import toast from "react-hot-toast";

export default function AddVehicle() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    brand: "",
    model: "",
    price: "",
    category: "",
    year: "",
    kmDriven: "",
    fuelType: "",
    description: "",
    location: "",
  });

  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files).slice(0, 3);
    setImages(files);

    const previewsArray = files.map((file) => URL.createObjectURL(file));
    setPreviews(previewsArray);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (images.length === 0) {
        toast.error("Please upload at least 1 image");
        return;
      }

      const data = new FormData();
      Object.keys(form).forEach((key) => data.append(key, form[key]));
      images.forEach((img) => data.append("images", img));

      await api.post("/vehicles", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Vehicle added successfully!");
      navigate("/my-vehicles");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add vehicle");
    }
  };

  return (
    <div className="
      max-w-2xl mx-auto mt-12 p-8 rounded-2xl
      bg-[#111418]/90 backdrop-blur-md
      shadow-2xl border border-white/10 text-[#ebeff2]
    ">
      <h2 className="
        text-3xl font-extrabold text-center mb-6 
        bg-gradient-to-r from-blue-500 to-gray-500 bg-clip-text text-transparent
      ">
        Add Your Vehicle
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" name="title" placeholder="Vehicle Title"
            value={form.title} onChange={handleChange}
            className="input-box-dark" required />

          <input type="text" name="brand" placeholder="Brand"
            value={form.brand} onChange={handleChange}
            className="input-box-dark" required />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" name="model" placeholder="Model"
            value={form.model} onChange={handleChange}
            className="input-box-dark" required />

          <input type="number" name="price" placeholder="Price"
            value={form.price} onChange={handleChange}
            className="input-box-dark" required />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" name="category" placeholder="Category"
            value={form.category} onChange={handleChange}
            className="input-box-dark" required />

          <input type="number" name="year" placeholder="Year"
            value={form.year} onChange={handleChange}
            className="input-box-dark" required />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="number" name="kmDriven" placeholder="Kilometers Driven"
            value={form.kmDriven} onChange={handleChange}
            className="input-box-dark" required />

          <input type="text" name="fuelType" placeholder="Fuel Type (Petrol/Diesel/EV)"
            value={form.fuelType} onChange={handleChange}
            className="input-box-dark" required />
        </div>

        <textarea
          name="description"
          placeholder="Vehicle Description"
          value={form.description}
          onChange={handleChange}
          className="input-box-dark h-28 resize-none"
          required
        ></textarea>

        <input
          type="text"
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
          className="input-box-dark"
          required
        />

        {/* Image Upload */}
        <div className="bg-[#1a1f24] border border-white/10 p-4 rounded-lg">
          <label className="font-semibold">Upload Images (Max 3)</label>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageChange}
            className="mt-2"
          />

          <div className="flex gap-3 mt-3">
            {previews.map((src, i) => (
              <img key={i} src={src} alt={`preview-${i}`}
                className="w-24 h-24 object-cover rounded-lg shadow-md border border-white/10"
              />
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="
            w-full py-3 rounded-xl 
            bg-gradient-to-r from-blue-600 to-gray-700
            text-white font-semibold text-lg
            shadow-lg hover:opacity-90 transition
          "
        >
          Add Vehicle
        </button>
      </form>
    </div>
  );
}

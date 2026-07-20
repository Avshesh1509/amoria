"use client";

import { useState } from "react";
import axios from "axios";
import Image from "next/image";
import { FaCloudUploadAlt, FaTrash } from "react-icons/fa";
import toast from "react-hot-toast";

export default function ImageUpload({
  label,
  image,
  setImage,
}) {
  const [loading, setLoading] = useState(false);

  const uploadImage = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setLoading(true);

    const data = new FormData();

    data.append("file", file);
    data.append("upload_preset", "amoria_upload");

    try {
      const res = await axios.post(
        "https://api.cloudinary.com/v1_1/bxfmrdrs/image/upload",
        data
      );

      setImage(res.data.secure_url);

      toast.success("Image Uploaded Successfully 🎉");
    } catch (error) {
      console.log(error);

      toast.error("Upload Failed");
    }

    setLoading(false);
  };

  const removeImage = () => {
    setImage("");

    toast.success("Image Removed");
  };
    return (
    <div className="space-y-5">

      <label className="block text-sm font-semibold text-gray-700">
        {label}
      </label>

      {/* Upload Button */}

      <label className="flex items-center justify-center gap-3 w-full h-36 border-2 border-dashed border-purple-400 rounded-2xl cursor-pointer hover:bg-purple-50 transition">

        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={uploadImage}
        />

        <FaCloudUploadAlt className="text-3xl text-purple-700" />

        <div className="text-center">

          <p className="font-semibold text-purple-700">
            {loading ? "Uploading..." : "Click to Upload"}
          </p>

          <p className="text-sm text-gray-500">
            JPG, PNG, WEBP
          </p>

        </div>

      </label>

      {/* Preview */}

      {image && (

        <div className="relative w-56">

          <Image
            src={image}
            alt="Preview"
            width={220}
            height={220}
            className="rounded-xl border shadow-md object-cover"
          />

          <button
            type="button"
            onClick={removeImage}
            className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transition"
          >
            <FaTrash />
          </button>

        </div>

      )}

    </div>
  );
}
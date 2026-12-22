"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { slugify } from "@/lib/productUrl";

// Hook to fetch categories
function useCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("/api/categories?activeOnly=true");
        const data = await response.json();

        if (data.success) {
          setCategories(data.categories);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return { categories, loading };
}

export default function ProductForm({ product, isOpen, onClose, onSuccess }) {
  const { categories, loading: categoriesLoading } = useCategories();
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    category: "",
    image: "",
    images: [],
    description: "",
    detailedDescription: "",
    benefits: [""],
    ingredients: "",
    origin: "",
    storage: "",
    shelfLife: "",
    mainPrice: "",
    discountPrice: "",
    variants: [],
    rating: 0,
    reviews: 0,
    status: "available",
    inStock: true,
    featured: false,
    preOrder: false,
    comingSoon: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const addVariant = () =>
    setFormData((prev) => ({
      ...prev,
      variants: [...prev.variants, { label: "", price: "" }],
    }));
  const removeVariant = (index) =>
    setFormData((prev) => ({
      ...prev,
      variants: prev.variants.filter((_, i) => i !== index),
    }));
  const updateVariant = (index, field, value) =>
    setFormData((prev) => ({
      ...prev,
      variants: prev.variants.map((v, i) =>
        i === index ? { ...v, [field]: value } : v
      ),
    }));
  const [uploadingImages, setUploadingImages] = useState(false);
  const [imagePreviews, setImagePreviews] = useState([]); // Store { file: File, preview: string } or { url: string } for existing images

  useEffect(() => {
    if (product) {
      // Get existing images array, or create array from main image if images array doesn't exist
      let existingImages = [];

      if (
        product.images &&
        Array.isArray(product.images) &&
        product.images.length > 0
      ) {
        // Use images array if it exists and has items
        existingImages = product.images;
      } else if (product.image) {
        // Fallback to main image if images array is empty or doesn't exist
        existingImages = [product.image];
      }

      setFormData({
        name: product.name || "",
        slug: product.slug || "",
        category: product.category || "",
        image: product.image || "",
        images: existingImages,
        description: product.description || "",
        detailedDescription: product.detailedDescription || "",
        benefits:
          product.benefits && product.benefits.length > 0
            ? product.benefits
            : [""],
        ingredients: product.ingredients || "",
        origin: product.origin || "",
        storage: product.storage || "",
        shelfLife: product.shelfLife || "",
        mainPrice: product.mainPrice || "",
        discountPrice: product.discountPrice || "",
        variants: Array.isArray(product.variants)
          ? product.variants.map((v) => ({ label: v.label, price: v.price }))
          : [],
        rating: product.rating || 0,
        reviews: product.reviews || 0,
        status: product.status || "available",
        inStock: product.inStock !== undefined ? product.inStock : true,
        featured: product.featured || false,
        preOrder: product.preOrder || false,
        comingSoon: product.comingSoon || "",
      });
      // Set previews for existing images - mark them as existing URLs
      setImagePreviews(
        existingImages.map((url) => ({ url, isExisting: true })),
      );
    } else {
      // Reset form for new product
      setFormData({
        name: "",
        slug: "",
        category: "",
        image: "",
        images: [],
        description: "",
        detailedDescription: "",
        benefits: [""],
        ingredients: "",
        origin: "",
        storage: "",
        shelfLife: "",
        mainPrice: "",
        discountPrice: "",
        variants: [],
        rating: 0,
        reviews: 0,
        status: "available",
        inStock: true,
        featured: false,
        preOrder: false,
        comingSoon: "",
      });
      setImagePreviews([]);
    }
  }, [product, isOpen]);

  // Cleanup object URLs when component unmounts or form closes
  useEffect(() => {
    return () => {
      imagePreviews.forEach((preview) => {
        if (preview.preview) {
          URL.revokeObjectURL(preview.preview);
        }
      });
    };
  }, []); // Only run on unmount

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setFormData((prev) => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: type === "number" ? Number(value) : value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]:
          type === "checkbox"
            ? checked
            : type === "number"
              ? Number(value)
              : value,
      }));
    }
  };

  const handleBenefitChange = (index, value) => {
    const newBenefits = [...formData.benefits];
    newBenefits[index] = value;
    setFormData((prev) => ({ ...prev, benefits: newBenefits }));
  };

  const addBenefit = () => {
    setFormData((prev) => ({
      ...prev,
      benefits: [...prev.benefits, ""],
    }));
  };

  const removeBenefit = (index) => {
    if (formData.benefits.length > 1) {
      const newBenefits = formData.benefits.filter((_, i) => i !== index);
      setFormData((prev) => ({ ...prev, benefits: newBenefits }));
    }
  };

  const handleImageSelect = (files) => {
    if (!files || files.length === 0) return;

    const newPreviews = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];

      // Validate file type
      if (!file.type.startsWith("image/")) {
        toast.error(`${file.name} is not an image file`, { icon: "⚠️" });
        continue;
      }

      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        toast.error(`${file.name} is too large. Max size is 10MB`, {
          icon: "⚠️",
        });
        continue;
      }

      // Create preview URL for the file
      const preview = URL.createObjectURL(file);
      newPreviews.push({ file, preview });
    }

    // Add new previews to existing ones
    setImagePreviews((prev) => [...prev, ...newPreviews]);
  };

  const removeImage = (index) => {
    const preview = imagePreviews[index];

    // Revoke object URL if it's a file preview
    if (preview.file && preview.preview) {
      URL.revokeObjectURL(preview.preview);
    }

    // Remove from previews
    const newPreviews = imagePreviews.filter((_, i) => i !== index);
    setImagePreviews(newPreviews);

    // Update formData images array (only keep existing URLs, files will be uploaded on submit)
    const existingUrls = newPreviews.filter((p) => p.url).map((p) => p.url);
    setFormData((prev) => ({
      ...prev,
      images: existingUrls,
      // Update main image to first image if current main was removed
      image: existingUrls.length > 0 ? existingUrls[0] : "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setUploadingImages(true);

    try {
      // Upload new image files first
      const newFiles = imagePreviews.filter((p) => p.file).map((p) => p.file);
      const uploadedUrls = [];

      for (const file of newFiles) {
        try {
          const formData = new FormData();
          formData.append("image", file);

          const response = await fetch("/api/upload/image", {
            method: "POST",
            body: formData,
          });

          const data = await response.json();

          if (response.ok && data.success) {
            uploadedUrls.push(data.url);
          } else {
            toast.error(`Failed to upload ${file.name}`, { icon: "⚠️" });
          }
        } catch (error) {
          console.error("Error uploading image:", error);
          toast.error(`Failed to upload ${file.name}`, { icon: "⚠️" });
        }
      }

      // Combine existing URLs with newly uploaded URLs
      const existingUrls = imagePreviews.filter((p) => p.url).map((p) => p.url);
      const allImageUrls = [...existingUrls, ...uploadedUrls];

      // Clean up empty benefits and weight options
      const cleanedData = {
        ...formData,
        // Set first image as main image
        image: allImageUrls[0],
        images: allImageUrls,
        benefits: formData.benefits.filter((b) => b.trim() !== ""),
        mainPrice: Number(formData.mainPrice),
        discountPrice: formData.discountPrice
          ? Number(formData.discountPrice)
          : null,
        variants: formData.variants
          .filter((v) => String(v.label).trim() && Number(v.price) > 0)
          .map((v) => ({ label: String(v.label).trim(), price: Number(v.price) })),
      };

      // Validate that we have at least one image
      if (allImageUrls.length === 0) {
        toast.error("Please add at least one product image", { icon: "⚠️" });
        setUploadingImages(false);
        setIsSubmitting(false);
        return;
      }

      // Get product ID - handle both _id and id
      const productId = product?._id || product?.id;
      const url = productId ? `/api/products/${productId}` : "/api/products";
      const method = productId ? "PATCH" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(cleanedData),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(
          productId
            ? "Product updated successfully!"
            : "Product created successfully!",
          { icon: "✅" },
        );

        onSuccess();
        handleClose();
      } else {
        console.error("Error response:", data);
        toast.error(data.error || "Failed to save product", { icon: "⚠️" });
      }
    } catch (error) {
      console.error("Error saving product:", error);
      toast.error("Failed to save product. Please try again.", { icon: "⚠️" });
    } finally {
      setIsSubmitting(false);
      setUploadingImages(false);
    }
  };

  const handleClose = () => {
    // Clean up object URLs before closing
    imagePreviews.forEach((preview) => {
      if (preview.preview) {
        URL.revokeObjectURL(preview.preview);
      }
    });
    setImagePreviews([]);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto my-8"
        >
          <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between z-30">
            <h2 className="text-2xl font-bold text-gray-900">
              {product ? "Edit Product" : "Create New Product"}
            </h2>
            <button
              onClick={handleClose}
              className="p-2 hover:bg-gray-300 text-gray-700 rounded-full transition active:scale-95 touch-manipulation"
            >
              <X size={24} className="text-black" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                Basic Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="e.g., অর্গানিক খাঁটি ঘি"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    URL name (English)
                  </label>
                  <input
                    type="text"
                    name="slug"
                    value={formData.slug}
                    onChange={handleChange}
                    placeholder="e.g., khejur-patali-gur"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Page address: /products/{slugify(formData.slug) || "(product number)"}. Changing it later breaks links already shared.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category *
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    disabled={categoriesLoading}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed text-gray-900"
                  >
                    <option value="">
                      {categoriesLoading
                        ? "Loading categories..."
                        : "Select Category"}
                    </option>
                    {categories.map((category) => (
                      <option key={category._id} value={category.name}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Product Images *
                  </label>

                  {/* File Input */}
                  <div className="mb-4">
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(e) => {
                        handleImageSelect(Array.from(e.target.files));
                        e.target.value = ""; // Reset input so same file can be selected again
                      }}
                      disabled={isSubmitting || uploadingImages}
                      className="hidden"
                      id="image-upload"
                    />
                    <label
                      htmlFor="image-upload"
                      className={`inline-flex items-center gap-2 px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-green-500 hover:bg-green-50 transition ${
                        isSubmitting || uploadingImages
                          ? "opacity-50 cursor-not-allowed"
                          : ""
                      }`}
                    >
                      <Plus size={18} />
                      <span className="text-sm font-medium text-gray-700">
                        Select Images
                      </span>
                    </label>
                    <p className="text-xs text-gray-500 mt-1">
                      You can select multiple images. Max size: 10MB per image.
                      Images will be uploaded when you submit the form.
                    </p>
                  </div>

                  {/* Image Preview Grid */}
                  {imagePreviews.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-gray-700">
                        {imagePreviews.length}{" "}
                        {imagePreviews.length === 1 ? "Image" : "Images"}
                        {product && " (Hover and click X to remove)"}
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {imagePreviews.map((preview, index) => {
                          const imageUrl = preview.preview || preview.url;
                          const isFirstImage = index === 0;
                          const isExisting = preview.isExisting || preview.url;
                          return (
                            <div
                              key={index}
                              className="relative group border-2 rounded-lg overflow-hidden bg-gray-50"
                            >
                              <img
                                src={imageUrl}
                                alt={`Product image ${index + 1}`}
                                className="w-full h-32 object-cover"
                              />
                              {isFirstImage && (
                                <div className="absolute top-1 left-1 bg-green-600 text-white text-xs px-2 py-1 rounded font-semibold z-10">
                                  Main
                                </div>
                              )}
                              {isExisting && (
                                <div className="absolute top-1 right-1 bg-blue-600 text-white text-xs px-2 py-1 rounded font-semibold z-10">
                                  Existing
                                </div>
                              )}
                              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <button
                                  type="button"
                                  onClick={() => removeImage(index)}
                                  className="p-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition shadow-lg"
                                  disabled={isSubmitting || uploadingImages}
                                  title="Remove image"
                                >
                                  <X size={18} />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Short Description *
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                    rows={2}
                    placeholder="e.g., খাঁটি দুধ থেকে তৈরি, সম্পূর্ণ ভেজালমুক্ত। স্বাদ ও স্বাস্থ্য একসাথে।"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Detailed Description
                  </label>
                  <textarea
                    name="detailedDescription"
                    value={formData.detailedDescription}
                    onChange={handleChange}
                    rows={4}
                    placeholder="e.g., আমাদের অর্গানিক খাঁটি ঘি সম্পূর্ণ প্রাকৃতিক পদ্ধতিতে তৈরি। এটি খাঁটি গরুর দুধ থেকে তৈরি করা হয়..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900"
                  />
                </div>
              </div>
            </div>

            {/* Benefits */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                Benefits
              </h3>
              {formData.benefits.map((benefit, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={benefit}
                    onChange={(e) => handleBenefitChange(index, e.target.value)}
                    placeholder="e.g., হজমশক্তি বৃদ্ধি করে"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900"
                  />
                  {formData.benefits.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeBenefit(index)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                    >
                      <Trash2 size={20} />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={addBenefit}
                className="flex items-center gap-2 text-green-600 hover:text-green-700 font-semibold"
              >
                <Plus size={18} />
                Add Benefit
              </button>
            </div>

            {/* Additional Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                Additional Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Ingredients
                  </label>
                  <input
                    type="text"
                    name="ingredients"
                    value={formData.ingredients}
                    onChange={handleChange}
                    placeholder="e.g., খাঁটি গরুর দুধ"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Origin
                  </label>
                  <input
                    type="text"
                    name="origin"
                    value={formData.origin}
                    onChange={handleChange}
                    placeholder="e.g., বাংলাদেশের গ্রামীণ এলাকা"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Storage Instructions
                  </label>
                  <input
                    type="text"
                    name="storage"
                    value={formData.storage}
                    onChange={handleChange}
                    placeholder="e.g., ঠান্ডা ও শুষ্ক স্থানে সংরক্ষণ করুন"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Shelf Life
                  </label>
                  <input
                    type="text"
                    name="shelfLife"
                    value={formData.shelfLife}
                    onChange={handleChange}
                    placeholder="e.g., ২ বছর"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900"
                  />
                </div>
              </div>
            </div>

            {/* Price */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                Price *
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Main Price (৳) *
                  </label>
                  <input
                    type="number"
                    name="mainPrice"
                    value={formData.mainPrice}
                    onChange={handleChange}
                    required
                    min="0"
                    placeholder="e.g., 1500"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Discount Price (৳)
                  </label>
                  <input
                    type="number"
                    name="discountPrice"
                    value={formData.discountPrice}
                    onChange={handleChange}
                    min="0"
                    placeholder="e.g., 1200 (optional)"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Leave empty if no discount
                  </p>
                </div>
              </div>
            </div>

            {/* Weight variants */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                ওজন ও দাম (Weight variants)
              </h3>
              <p className="text-xs text-gray-500">
                একাধিক ওজন থাকলে প্রতিটার দাম দিন। যে ওজনের দাম উপরের
                Discount/Main Price এর সমান, কার্ডে সেটাই দেখাবে। খালি রাখলে
                একটাই দাম চলবে।
              </p>
              {formData.variants.map((variant, index) => (
                <div key={index} className="flex gap-2 items-center">
                  <input
                    type="text"
                    value={variant.label}
                    onChange={(e) => updateVariant(index, "label", e.target.value)}
                    placeholder="e.g., 500 গ্রাম"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900"
                  />
                  <input
                    type="number"
                    min="0"
                    value={variant.price}
                    onChange={(e) => updateVariant(index, "price", e.target.value)}
                    placeholder="দাম ৳"
                    className="w-32 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900"
                  />
                  <button
                    type="button"
                    onClick={() => removeVariant(index)}
                    className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg"
                    aria-label="এই ওজন বাদ দিন"
                  >
                    ✕
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={addVariant}
                className="px-4 py-2 border border-green-600 text-green-700 rounded-lg hover:bg-green-50 text-sm font-medium"
              >
                + ওজন যোগ করুন
              </button>
            </div>

            {/* Status & Settings */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                Status & Settings
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900"
                  >
                    <option value="available">Available</option>
                    <option value="upcoming">Upcoming</option>
                    <option value="out_of_stock">Out of Stock</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Rating
                  </label>
                  <input
                    type="number"
                    name="rating"
                    value={formData.rating}
                    onChange={handleChange}
                    min="0"
                    max="5"
                    step="0.1"
                    placeholder="e.g., 4.5"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Reviews Count
                  </label>
                  <input
                    type="number"
                    name="reviews"
                    value={formData.reviews}
                    onChange={handleChange}
                    min="0"
                    placeholder="e.g., 12"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Coming Soon Text
                  </label>
                  <input
                    type="text"
                    name="comingSoon"
                    value={formData.comingSoon}
                    onChange={handleChange}
                    placeholder="e.g., শীঘ্রই আসছে"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-gray-900"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="inStock"
                    checked={formData.inStock}
                    onChange={handleChange}
                    className="w-4 h-4 text-green-600 rounded focus:ring-green-500"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    In Stock
                  </span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="featured"
                    checked={formData.featured}
                    onChange={handleChange}
                    className="w-4 h-4 text-green-600 rounded focus:ring-green-500"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Featured
                  </span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="preOrder"
                    checked={formData.preOrder}
                    onChange={handleChange}
                    className="w-4 h-4 text-green-600 rounded focus:ring-green-500"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Pre-Order
                  </span>
                </label>
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 px-6 py-3 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white rounded-lg font-semibold transition"
              >
                {isSubmitting
                  ? "Saving..."
                  : product
                    ? "Update Product"
                    : "Create Product"}
              </button>
              <button
                type="button"
                onClick={handleClose}
                disabled={isSubmitting || uploadingImages}
                className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-semibold transition disabled:opacity-50"
              >
                Cancel
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

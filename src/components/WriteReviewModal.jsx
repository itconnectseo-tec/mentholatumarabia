"use client";
import React, { useState } from "react";
import { X, Star, CircleCheck } from "lucide-react";
import { useTranslation } from "../context/LanguageContext";
import { submitReview } from "../services/mainService";

const MAX_REVIEW_LENGTH = 2000;
const MAX_PHOTOS = 5;

const emptyForm = {
  rating: 0,
  reviewText: "",
  video: null,
  photos: [],
  name: "",
  email: "",
  jobTitle: "",
};

export default function WriteReviewModal({ isOpen, onClose, productId }) {
  const { t } = useTranslation();
  const [step, setStep] = useState("form");
  const [form, setForm] = useState(emptyForm);
  const [hoverRating, setHoverRating] = useState(0);
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const resetAndClose = () => {
    setStep("form");
    setForm(emptyForm);
    setHoverRating(0);
    setTouched({});
    setLoading(false);
    setError("");
    onClose();
  };

  const emailValid = /\S+@\S+\.\S+/.test(form.email);
  const isValid = form.rating > 0 && form.reviewText.trim().length > 0 && form.name.trim().length > 0 && emailValid;

  const handleVideoChange = (e) => {
    const file = e.target.files?.[0];
    if (file) setForm((p) => ({ ...p, video: file }));
    e.target.value = "";
  };

  const handlePhotosChange = (e) => {
    const files = Array.from(e.target.files || []);
    setForm((p) => ({ ...p, photos: [...p.photos, ...files].slice(0, MAX_PHOTOS) }));
    e.target.value = "";
  };

  const handleSubmit = async () => {
    setTouched({ name: true, email: true, reviewText: true, rating: true });
    if (!isValid) return;

    setLoading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("type", productId ? "product" : "general");
      if (productId) formData.append("product_id", productId);
      formData.append("rating", form.rating);
      formData.append("comment", form.reviewText);
      formData.append("user_name", form.name);
      formData.append("user_email", form.email);
      formData.append("user_job_title", form.jobTitle);
      if (form.video) formData.append("video[]", form.video);
      form.photos.forEach((photo) => formData.append("image[]", photo));

      await submitReview(formData);
      setStep("success");
    } catch (err) {
      console.error("Submit review error:", err);
      setError(err?.response?.data?.message || t("home.reviewModal.errorMessage"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-[462px] bg-white rounded-2xl p-5 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`flex items-center ${step === "form" ? "justify-between" : "justify-end"} mb-5`}>
          {step === "form" && (
            <h3 className="text-[20px] font-poppins font-medium text-[#11181F]">
              {t("home.reviewModal.title")}
            </h3>
          )}
          <button
            type="button"
            onClick={resetAndClose}
            className="w-6 h-6 flex items-center justify-center text-[#11181F] hover:opacity-70 transition-opacity cursor-pointer shrink-0"
            aria-label={t("home.reviewModal.close")}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {step === "form" ? (
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-[14px] font-poppins text-[#11181F]">
                {t("home.reviewModal.overallRating")}
              </label>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setForm((p) => ({ ...p, rating: n }))}
                    onMouseEnter={() => setHoverRating(n)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="cursor-pointer"
                    aria-label={`${n} star`}
                  >
                    <Star
                      className={`w-5 h-5 text-[#E4242C] ${
                        (hoverRating || form.rating) >= n ? "fill-[#E4242C]" : "fill-none"
                      }`}
                      strokeWidth={1.5}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[14px] font-poppins text-[#11181F]">
                {t("home.reviewModal.yourReview")}
              </label>
              <div className="border border-[#303030] rounded-lg p-2.5">
                <textarea
                  rows={4}
                  maxLength={MAX_REVIEW_LENGTH}
                  value={form.reviewText}
                  onChange={(e) => setForm((p) => ({ ...p, reviewText: e.target.value }))}
                  onBlur={() => setTouched((p) => ({ ...p, reviewText: true }))}
                  placeholder={t("home.reviewModal.reviewPlaceholder")}
                  className="w-full text-[14px] font-poppins text-[#303030] outline-none resize-none"
                />
                <div className="text-[12px] font-poppins text-[#303030] text-end">
                  {form.reviewText.length}/{MAX_REVIEW_LENGTH}
                </div>
              </div>
            </div>

            <div className="flex items-stretch gap-2">
              <label className="flex-1 flex flex-col items-center justify-center gap-1 border border-[#303030] rounded-lg p-3 cursor-pointer">
                <span className="text-[30px] leading-none text-[#11181F]">+</span>
                <span className="text-[12px] font-poppins text-[#11181F]">{t("home.reviewModal.addVideo")}</span>
                <span className="text-[12px] font-poppins text-[#11181F]">{form.video ? 1 : 0}/1</span>
                <input type="file" accept="video/*" className="hidden" onChange={handleVideoChange} />
              </label>
              <span className="self-center text-[12px] font-poppins text-[#11181F]">
                {t("home.reviewModal.or")}
              </span>
              <label className="flex-1 flex flex-col items-center justify-center gap-1 border border-[#303030] rounded-lg p-3 cursor-pointer">
                <span className="text-[30px] leading-none text-[#11181F]">+</span>
                <span className="text-[12px] font-poppins text-[#11181F]">{t("home.reviewModal.addPhoto")}</span>
                <span className="text-[12px] font-poppins text-[#11181F]">{form.photos.length}/{MAX_PHOTOS}</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={handlePhotosChange}
                  disabled={form.photos.length >= MAX_PHOTOS}
                />
              </label>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[14px] font-poppins text-[#11181F]">{t("home.reviewModal.name")}</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                onBlur={() => setTouched((p) => ({ ...p, name: true }))}
                className={`w-full h-[38px] px-3 rounded-lg border text-[14px] font-poppins outline-none ${
                  touched.name && !form.name.trim() ? "border-red-500" : "border-[#303030]"
                }`}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[14px] font-poppins text-[#11181F]">{t("home.reviewModal.email")}</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                onBlur={() => setTouched((p) => ({ ...p, email: true }))}
                className={`w-full h-[38px] px-3 rounded-lg border text-[14px] font-poppins outline-none ${
                  touched.email && !emailValid ? "border-red-500" : "border-[#303030]"
                }`}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[14px] font-poppins text-[#11181F]">{t("home.reviewModal.jobTitle")}</label>
              <input
                type="text"
                value={form.jobTitle}
                onChange={(e) => setForm((p) => ({ ...p, jobTitle: e.target.value }))}
                className="w-full h-[38px] px-3 rounded-lg border border-[#303030] text-[14px] font-poppins outline-none"
              />
            </div>

            {error && <p className="text-[13px] font-poppins text-red-600">{error}</p>}

            <button
              type="button"
              onClick={handleSubmit}
              disabled={!isValid || loading}
              className={`w-full h-10 rounded-lg text-[14px] font-poppins font-medium text-white transition-colors ${
                isValid ? "bg-[#035CAB] hover:bg-[#024a8a] cursor-pointer" : "bg-[#035CAB]/30 cursor-not-allowed"
              }`}
            >
              {loading ? t("home.reviewModal.submitting") : t("home.reviewModal.submit")}
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <CircleCheck className="w-10 h-10 text-[#20B038]" strokeWidth={1.5} />
            <h3 className="text-[20px] font-poppins font-medium text-[#11181F]">
              {t("home.reviewModal.thankYouTitle")}
            </h3>
            <p className="text-[14px] font-poppins text-[#11181F]">{t("home.reviewModal.thankYouText")}</p>
            <button
              type="button"
              onClick={resetAndClose}
              className="w-fit h-10 px-4 rounded-lg text-[14px] font-poppins font-medium text-white bg-[#035CAB] hover:bg-[#024a8a] transition-colors cursor-pointer"
            >
              {t("home.reviewModal.continue")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

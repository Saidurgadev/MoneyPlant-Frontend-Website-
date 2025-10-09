"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

// 1️⃣ Define validation schema with Zod
const contactFormSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  mobile: z
    .string()
    .regex(/^\+?\d{10,15}$/, "Invalid mobile number")
    .min(10, "Mobile number must be at least 10 digits"),
  inquiryType: z.string().min(1, "Select an inquiry type"),
  stateProvince: z.string().min(2, "Enter your state or province"),
  message: z.string().min(5, "Message must be at least 5 characters"),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export const ContactForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      mobile: "",
      inquiryType: "",
      stateProvince: "",
      message: "",
    },
  });

  const inquiryOptions = [
    { value: "", label: "Select Inquiry Type" },
    { value: "general", label: "General Inquiry" },
    { value: "support", label: "Support" },
    { value: "sales", label: "Sales" },
  ];

  const onSubmit = (data: ContactFormValues) => {
    console.log("Form submitted:", data);
    alert("Message sent successfully!");
    reset();
  };

  return (
    <div className="max-w-4xl mx-auto p-8 bg-gradient-to-r from-blue-50 to-white dark:from-neutral-900 dark:to-neutral-800 rounded-xl shadow-xl mt-25">
      <h2 className="text-center text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
        LET&apos;S{" "}
        <span style={{ color: "var(--primary-color)" }}>GET IN TOUCH</span>
      </h2>

      <p className="text-center text-gray-600 dark:text-gray-300 mb-8">
        Fill in the form below and we&apos;ll get back to you as soon as
        possible
      </p>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <input
              {...register("firstName")}
              placeholder="First Name"
              className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-orange-400 transition text-black dark:text-black ${
                errors.firstName
                  ? "border-red-500 focus:ring-red-400"
                  : "border-gray-300 dark:border-gray-700"
              }`}
            />
            {errors.firstName && (
              <span className="text-red-500 text-sm mt-1">
                {errors.firstName.message}
              </span>
            )}
          </div>
          <div className="flex flex-col">
            <input
              {...register("lastName")}
              placeholder="Last Name"
              className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-orange-400 transition text-black dark:text-black${
                errors.lastName
                  ? "border-red-500 focus:ring-red-400"
                  : "border-gray-300 dark:border-gray-700"
              }`}
            />
            {errors.lastName && (
              <span className="text-red-500 text-sm mt-1">
                {errors.lastName.message}
              </span>
            )}
          </div>
          <div className="flex flex-col">
            <input
              {...register("email")}
              type="email"
              placeholder="Email"
              className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-orange-400 transition text-black dark:text-black ${
                errors.email
                  ? "border-red-500 focus:ring-red-400"
                  : "border-gray-300 dark:border-gray-700"
              }`}
            />
            {errors.email && (
              <span className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </span>
            )}
          </div>
        
          <div className="flex flex-col">
            <input
              {...register("mobile")}
              type="tel"
              placeholder="Mobile Number"
              onKeyPress={(e: React.KeyboardEvent<HTMLInputElement>) => {
                if (!/[0-9+]/.test(e.key)) {
                  e.preventDefault();
                }
              }}
              className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-orange-400 transition text-black dark:text-black${
                errors.mobile
                  ? "border-red-500 focus:ring-red-400"
                  : "border-gray-300 dark:border-gray-700"
              }`}
            />
          </div>

          <div className="flex flex-col">
            <select
              {...register("inquiryType")}
              className={`w-full px-4 py-3 rounded-lg border bg-white dark:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-orange-400 transition text-black dark:text-black${
                errors.inquiryType
                  ? "border-red-500 focus:ring-red-400"
                  : "border-gray-300 dark:border-gray-700"
              }`}
            >
              {inquiryOptions.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                  disabled={option.value === ""}
                >
                  {option.label}
                </option>
              ))}
            </select>
            {errors.inquiryType && (
              <span className="text-red-500 text-sm mt-1">
                {errors.inquiryType.message}
              </span>
            )}
          </div>
          <div className="flex flex-col">
            <input
              {...register("stateProvince")}
              placeholder="State / Province"
              className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-orange-400 transition text-black dark:text-black ${
                errors.stateProvince
                  ? "border-red-500 focus:ring-red-400"
                  : "border-gray-300 dark:border-gray-700"
              }`}
            />
            {errors.stateProvince && (
              <span className="text-red-500 text-sm mt-1">
                {errors.stateProvince.message}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col">
          <textarea
            {...register("message")}
            placeholder="Your Message"
            rows={6}
            className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-orange-400 transition resize-none text-black dark:text-black ${
              errors.message
                ? "border-red-500 focus:ring-red-400"
                : "border-gray-300 dark:border-gray-700"
            }`}
          />
          {errors.message && (
            <span className="text-red-500 text-sm mt-1">
              {errors.message.message}
            </span>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full text-white font-bold px-6 py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
          style={{
            backgroundColor: "var(--primary-color)",
            color: "var(--button-text-color)",
          }}
        >
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;

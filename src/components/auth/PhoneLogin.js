"use client";

import React, { useState, useEffect } from "react";
import { auth } from "@/lib/firebase"; // আমরা যে ফাইলটি মাত্র বানালাম
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { useRouter } from "next/navigation";

export default function PhoneLogin() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState("phone"); // 'phone' অথবা 'otp'
  const [confirmationResult, setConfirmationResult] = useState(null);
  const [error, setError] = useState("");
  const router = useRouter();

  // Recaptcha সেটআপ
  useEffect(() => {
    window.recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", {
      size: "invisible",
    });
  }, []);

  // OTP পাঠানোর ফাংশন
  const handleSendOTP = async () => {
    setError("");
    try {
      const formattedPhone = phoneNumber.startsWith("+") ? phoneNumber : `+88${phoneNumber}`;
      const confirmation = await signInWithPhoneNumber(auth, formattedPhone, window.recaptchaVerifier);
      setConfirmationResult(confirmation);
      setStep("otp");
      alert("আপনার ফোনে OTP পাঠানো হয়েছে!");
    } catch (err) {
      console.error(err);
      setError("OTP পাঠানো যায়নি। নম্বরটি চেক করুন বা আবার চেষ্টা করুন।");
    }
  };

  // OTP ভেরিফাই করার ফাংশন
  const handleVerifyOTP = async () => {
    setError("");
    try {
      await confirmationResult.confirm(otp);
      alert("লগইন সফল হয়েছে!");
      router.push("/dashboard"); // লগইন সফল হলে ড্যাশবোর্ডে নিয়ে যাবে
    } catch (err) {
      setError("ভুল OTP দিয়েছেন। আবার চেষ্টা করুন।");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">শিক্ষা অ্যাপ</h2>
        
        {error && <p className="text-red-500 mb-4 text-center text-sm">{error}</p>}

        {step === "phone" ? (
          <>
            <label className="block mb-2 text-sm font-medium">মোবাইল নম্বর</label>
            <input
              type="text"
              placeholder="+8801XXXXXXXXX"
              className="w-full p-2 border rounded mb-4"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
            />
            <button
              onClick={handleSendOTP}
              className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
            >
              OTP পাঠান
            </button>
          </>
        ) : (
          <>
            <label className="block mb-2 text-sm font-medium">OTP কোড দিন</label>
            <input
              type="text"
              placeholder="৬ ডিজিটের কোড"
              className="w-full p-2 border rounded mb-4"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <button
              onClick={handleVerifyOTP}
              className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700"
            >
              ভেরিফাই করুন
            </button>
          </>
        )}
        {/* Firebase এর জন্য এটি প্রয়োজন */}
        <div id="recaptcha-container"></div>
      </div>
    </div>
  );
}
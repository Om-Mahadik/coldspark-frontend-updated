import React, { useState, useEffect } from "react";
import "./PaymentSection.css";
import { createOrder, verifyPayment } from "../../services/subscriptionService";
import { useNavigate } from "react-router-dom";
import { getAuth } from "firebase/auth";

const PaymentSection = ({ amount, couponApplied = null, discountAmount = 0 }) => {
  const navigate = useNavigate();
  const auth = getAuth();

  const [paymentMethod, setPaymentMethod] = useState("razorpay");
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
  });
  const [userId, setUserId] = useState(null);
  const plan = "pro"; // Plan is hardcoded

  // Fetch current user from Firebase Auth when component mounts
  useEffect(() => {
    const currentUser = auth.currentUser;
    if (currentUser) {
      setUserId(currentUser.uid);
      setFormData({
        name: currentUser.displayName || "",
        username: currentUser.email?.split("@")[0] || "",
        email: currentUser.email || "",
        phone: currentUser.phoneNumber || "",
      });
    }
  }, [auth]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePay = async () => {
    const { name, email, phone } = formData;

    if (!userId) {
      alert("User not found. Please log in.");
      return;
    }

    if (!name || !email || !phone) {
      alert("Please fill Name, Email, and Phone.");
      return;
    }

    if (paymentMethod === "paypal") {
      alert("PayPal option coming soon!");
      return;
    }

    const sdkLoaded = await loadRazorpayScript();
    if (!sdkLoaded) {
      alert("Razorpay SDK failed to load.");
      return;
    }

    try {
      // 1️⃣ Create order on backend
      const orderData = await createOrder(amount);

      // 2️⃣ Razorpay options
      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: "INR",
        name: "ColdSpark Pro Plan",
        description: `${plan} Plan Payment`,
        order_id: orderData.id,
        prefill: { name, email, contact: phone },
        theme: { color: "#000000ff" },
        handler: async function (response) {
          try {
            // 3️⃣ Verify payment on backend
            await verifyPayment({
              userId,
              plan,
              amount,
              paymentId: response.razorpay_payment_id,
              orderId: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature, // <-- this is correct
              couponApplied,
              discountAmount,
              duration: 1,
            });
            

            // 4️⃣ Redirect to success page
            navigate("/payment-success");
          } catch (err) {
            console.error("Payment verification failed:", err);
            alert("Payment verification failed. Please contact support.");
          }
        },
        modal: {
          ondismiss: function () {
            alert("Payment cancelled");
          },
        },
      };

      // 5️⃣ Open Razorpay checkout
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error("Error initiating payment:", err);
      alert("Error initiating payment. Try again.");
    }
  };

  return (
    <div className="payment-section">
      <h2>Payment Details</h2>

      {/* User Details Form */}
      {["name", "username", "email", "phone"].map(field => (
        <div className="form-group" key={field}>
          <label>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
          <input
            name={field}
            value={formData[field]}
            onChange={handleInputChange}
          />
        </div>
      ))}

      {/* Payment Options */}
      <div className="payment-options">
        <label>
          <input
            type="radio"
            value="razorpay"
            checked={paymentMethod === "razorpay"}
            onChange={() => setPaymentMethod("razorpay")}
          />
          Razorpay
        </label>
        <label>
          <input
            type="radio"
            value="paypal"
            checked={paymentMethod === "paypal"}
            onChange={() => setPaymentMethod("paypal")}
          />
          PayPal
        </label>
      </div>

      <button className="pay-btn" onClick={handlePay}>
        Pay ₹{amount}
      </button>
    </div>
  );
};

export default PaymentSection;

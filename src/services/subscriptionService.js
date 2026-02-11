import axios from "axios";

const API_URL = process.env.REACT_APP_BACKEND_URL + "/api/subscription";

/**
 * Create a Razorpay order
 * @param {number} amount - Amount in INR
 */
export const createOrder = async (amount) => {
  try {
    const response = await axios.post(`${API_URL}/create-order`, { amount });
    return response.data;
  } catch (error) {
    console.error("Error creating order:", error);
    throw error;
  }
};

/**
 * Verify payment and save subscription
 * @param {object} paymentData - Payment details
 */
export const verifyPayment = async (paymentData) => {
  try {
    console.log("🔹 Incoming verify-payment body:", paymentData);
    const response = await axios.post(`${API_URL}/verify-payment`, paymentData);
    return response.data;
  } catch (error) {
    console.error("Error verifying payment:", error);
    throw error;
  }
};

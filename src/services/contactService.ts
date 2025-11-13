import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../config/firebase";
import { ContactFormData } from "../types";

// Firebase service for contact form submissions
export const submitContactForm = async (
  formData: ContactFormData
): Promise<string> => {
  try {
    // Validate that db is initialized
    if (!db) {
      throw new Error(
        "Firestore is not initialized. Please check your Firebase configuration."
      );
    }

    // Prepare document data
    const documentData = {
      fullName: formData.fullName?.trim() || "",
      email: formData.email?.trim() || "",
      phone: formData.phone?.trim() || "",
      message: formData.message?.trim() || "",
      timestamp: serverTimestamp(),
      status: "new",
      ipAddress: null, // You can add IP tracking if needed
      userAgent: navigator.userAgent || "unknown",
      submittedAt: new Date().toISOString(),
    };

    // Validate required fields (message is optional)
    if (!documentData.fullName || !documentData.email) {
      throw new Error(
        "Missing required fields: fullName and email are required."
      );
    }

    // Add form data to Firestore
    const docRef = await addDoc(
      collection(db, "contact-submissions"),
      documentData
    );

    return docRef.id;
  } catch (error: any) {
    // Provide more specific error messages
    if (error?.code === "permission-denied") {
      throw new Error(
        "Permission denied. Please check Firestore security rules."
      );
    } else if (error?.code === "unavailable") {
      throw new Error(
        "Firestore service is temporarily unavailable. Please try again later."
      );
    } else if (error?.code === "invalid-argument") {
      throw new Error("Invalid data provided. Please check your form inputs.");
    } else if (error?.code === "unauthenticated") {
      throw new Error(
        "Authentication required. Please check your Firebase configuration."
      );
    } else if (
      error?.message?.includes("Missing or insufficient permissions")
    ) {
      throw new Error(
        "Insufficient permissions. Please check Firestore security rules."
      );
    } else if (error?.message?.includes("Firebase")) {
      throw new Error(`Firebase error: ${error.message}`);
    } else {
      throw new Error(
        error?.message || "Failed to submit form. Please try again."
      );
    }
  }
};

// Test Firebase connection
export const testFirebaseConnection = async (): Promise<boolean> => {
  try {
    if (!db) {
      return false;
    }

    // Try to get a reference to the collection (this doesn't actually read data)
    collection(db, "contact-submissions");
    return true;
  } catch (error) {
    return false;
  }
};

// Main service that handles Firebase submission
export const handleContactSubmission = async (
  formData: ContactFormData
): Promise<string> => {
  // Test connection first
  const isConnected = await testFirebaseConnection();
  if (!isConnected) {
    throw new Error(
      "Cannot connect to Firebase. Please check your configuration."
    );
  }

  // Submit to Firebase
  const documentId = await submitContactForm(formData);
  return documentId;
};

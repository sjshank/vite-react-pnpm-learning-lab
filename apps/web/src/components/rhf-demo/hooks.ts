import {useForm, useFormState} from "react-hook-form";
import type {DynamicProfileValuesInput, DynamicProfileValuesOutput} from "./types";
import {zodResolver} from "@hookform/resolvers/zod";
import {DynamicProfileSchema} from "./schema";

export const useProfileForm = () => {
  // Custom hook to encapsulate profile form logic
  const {
    // what is don't use register ?
    // If you don't use register, the form fields won't be tracked by react-hook-form, and validation won't work for those fields.
    register, // Function to register form fields for validation and value tracking
    handleSubmit, // Function to handle form submission with validation
    formState: {errors, isSubmitting}, // Object containing form state, including validation errors and submission status
    reset, // Function to reset the form to its default values
    control, // Object used to control individual form fields, often used with useWatch or Controller component
    getValues, // Function to get the current values of the form fields without triggering a re-render
    clearErrors, // Function to clear validation errors for specific fields or the entire form
    setError, // Function to manually set a validation error for a specific field
    setValue, // Function to programmatically set the value of a specific form field
    resetField,
    trigger, // Function to manually trigger validation for specific fields or the entire form
  } = useForm<DynamicProfileValuesInput, unknown, DynamicProfileValuesOutput>({
    // what does useForm do?
    // The useForm hook initializes the form and provides methods and state for managing form fields, validation, and submission.

    resolver: zodResolver(DynamicProfileSchema), // Use Zod schema for form validation with react-hook-form resolver
    // Provide default values for the form fields.
    // cached by react-hook-form to maintain form state across re-renders.
    defaultValues: {
      name: "",
      email: "",
      age: 0,
      hasAge: false,
      phone: [{number: ""}],
    },
    progressive: true, // Enable progressive validation, validating fields as they are filled
    criteriaMode: "firstError", // Collect all validation errors for a field, not just the first one
    reValidateMode: "onChange", // Re-validate fields on change, useful for dynamic forms like "hasAge"
    mode: "onSubmit", // Validation mode, triggers validation on blur event
    shouldUnregister: false, // Unregister fields when they are removed from the form, useful for conditional fields like "hasAge"
  });
  // Get the touched fields from the form state using useFormState hook with the control object.
  const {touchedFields} = useFormState({control});
  // Function to handle form submission
  // why async?
  // The onSubmit function is marked as async because form submission might involve asynchronous operations, such as sending data to a server.
  const onSubmit = async (data: DynamicProfileValuesOutput) => {
    console.log("Touched fields:", touchedFields);
    console.log("Form submitted with data:", data);
    // Get the phone numbers from the form values without triggering a re-render.
    const phoneNumbers = getValues("phone").map((p) => p.number);
    if (phoneNumbers.length > 2) {
      alert("You can only add up to 2 phone numbers");
      return;
    }
    reset(); // Reset the form after successful submission to clear all fields and return to default values
    setTimeout(() => {
      setError("root", {
        type: "server",
        message: "Server error: Could not save the profile. Try again.",
      });
    }, 1000);
    setTimeout(() => {
      clearErrors();
    }, 2000);
  };

  return {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    onSubmit,
    control,
    clearErrors,
    setValue,
    resetField,
    trigger,
    reset,
  };
};

import {UiButton} from "@learning/ui-kit";
import {useEffect, useId, useInsertionEffect, useLayoutEffect, useOptimistic, useRef, useState, useTransition} from "react";

// A like button component that uses optimistic UI updates and React's useTransition for async state management
export const LikeButton = () => {
  // Generate a unique ID for the like button element
  // it doesn't change between renders, ensuring a stable ID for the element
  const buttonId = useId();
  // Initialize the liked state and optimistic liked state
  // liked: the actual like status
  const [liked, setLiked] = useState<boolean>(false);
  // optimisticLiked: the like status used for optimistic UI updates
  const [optimisticLiked, toggleOptimisticLiked] = useOptimistic<boolean>(liked);
  // isPending: indicates if the async update is in progress
  // startTransition: function to start the async transition for updating the like status
  const [isPending, startTransition] = useTransition();

  const buttonRef = useRef<HTMLButtonElement | null>(null);

  // Function to update the like status asynchronously with a simulated delay
  const updateLikeStatus = async () => {
    await new Promise((resolve) => setTimeout(resolve, 3000));
    // Simulate an async operation to update the like status
    startTransition(() => {
      setLiked((prev) => !prev);
    });
  };

  const toggleLike = () => {
    const nextLiked = !optimisticLiked;
    // Focus the button after toggling the like status
    buttonRef.current?.focus();

    // Optimistically update the UI before the async update completes
    startTransition(async () => {
      toggleOptimisticLiked(nextLiked);
      try {
        await updateLikeStatus();
      } catch {
        console.error("Failed to update like status");
      }
    });
  };

  // useInsertionEffect: runs before mutations are applied to the DOM
  // useful for reading layout from the DOM and synchronously re-rendering before the browser paints
  useInsertionEffect(() => {
    console.log("1st use insertion effect:", document.getElementById(buttonId));
  }, []);

  // useLayoutEffect: runs after all DOM mutations but before the browser paints
  // useful for reading layout from the DOM and synchronously re-rendering before the browser paints
  useLayoutEffect(() => {
    console.log("2nd use layout effect:", buttonRef.current);
  }, []);

  // useEffect: runs after the component has rendered and the DOM has been updated
  // useful for performing side effects that don't require blocking the browser paint
  useEffect(() => {
    console.log("3rd use effect:", buttonRef.current);
    console.log("ButtonId : ", buttonId);
  }, [buttonId]);

  return <UiButton props={{type: "button", id: buttonId, onClick: () => toggleLike(), disabled: isPending, "aria-pressed": optimisticLiked, ref: buttonRef}}>{optimisticLiked ? "Unlike" : "Like"}</UiButton>;
};

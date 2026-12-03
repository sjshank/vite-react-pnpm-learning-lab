import {useState} from "react";

export const useDisclosure = () => {
  const [isOpen, setIsOpen] = useState(false);

  const onToggle = () => setIsOpen((prev) => !prev);

  return {isOpen, onToggle};
};

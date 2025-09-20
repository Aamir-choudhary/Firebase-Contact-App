import React from "react";
import { useState } from "react";
function useDiscolse() {
  const [open, setOpen] = useState(false);
  const isOpen = () => {
    setOpen(true);
  };
  const isClose = () => {
    setOpen(false);
  };
  return { open, isOpen, isClose };
}

export default useDiscolse;

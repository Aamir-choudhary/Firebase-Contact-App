import { createPortal } from "react-dom";
import { AiOutlineCloseCircle } from "react-icons/ai";

function Model({ isOpen, isClose, children }) {
  return createPortal(
    <>
      {isOpen && (
        <>
          <div className="fixed inset-0 z-50 flex min-h-full items-center justify-center">
            <div className="relative w-[348px] rounded-2xl bg-white p-3 shadow-lg">
              <div className="flex justify-end">
                <AiOutlineCloseCircle
                  onClick={isClose}
                  className="cursor-pointer text-3xl"
                />
              </div>
              {children}
            </div>
          </div>
          <div
            onClick={isClose}
            className="fixed inset-0 top-0 z-40 min-h-screen w-screen backdrop-blur"
          />
        </>
      )}
    </>,
    document.getElementById("model-root"),
  );
}

export default Model;

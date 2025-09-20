import { HiOutlineUserCircle } from "react-icons/hi2";
import { RiEdit2Fill } from "react-icons/ri";
import { IoMdTrash } from "react-icons/io";
import { deleteDoc, doc } from "firebase/firestore";
import { db } from "../config/firebase";
import useDiscolse from "../Hook/useDiscolse";
import AddUpdateContent from "./AddUpdateContent";
import { toast } from "react-toastify";
function ContectForm({ contact }) {
  const { isClose, isOpen, open } = useDiscolse();
  const contactDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "contact", id));
      toast.success("Contact Deleted Successfully");
    } catch {
      console.log(Error);
    }
  };
  return (
    <>
      <div className="mt-2 flex max-w-[371px] items-center gap-2 rounded-2xl bg-[#ffeaae] px-3 py-1.5">
        <div className="text-4xl text-[#F6820C]">
          <HiOutlineUserCircle />
        </div>
        <div className="">
          <h2 className="font-semibold">{contact.Name}</h2>
          <p className="text-sm">{contact.Email}</p>
        </div>
        <div className="ml-auto flex items-center gap-2 text-3xl">
          <RiEdit2Fill
            onClick={isOpen}
            className="cursor-pointer text-gray-700"
          />
          <IoMdTrash
            onClick={() => contactDelete(contact.id)}
            className="cursor-pointer text-[#F6820C]"
          />
        </div>
      </div>
      <AddUpdateContent
        isOpen={open}
        isClose={isClose}
        isUpdate
        contact={contact}
      />
    </>
  );
}

export default ContectForm;

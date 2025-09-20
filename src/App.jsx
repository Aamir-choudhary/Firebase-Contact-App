import Navbar from "./Components/Navbar";
import { IoSearchSharp } from "react-icons/io5";
import { AiFillPlusCircle } from "react-icons/ai";
import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "./config/firebase";
import { ToastContainer } from "react-toastify";
import AddUpdateContent from "./Components/AddUpdateContent";
import ContectForm from "./Components/ContectForm";
import useDiscolse from "./Hook/useDiscolse";
import NoFound from "./Components/NoFound";

function App() {
  const { isClose, isOpen, open } = useDiscolse();
  const [contacts, setContacts] = useState([]);
  const [allContacts, setAllContacts] = useState([]);

  useEffect(() => {
    const contactRef = collection(db, "contact");
    const unsubscribe = onSnapshot(contactRef, (snapshot) => {
      const contactLists = snapshot.docs.map((doc) => {
        return {
          id: doc.id,
          ...doc.data(),
        };
      });
      setContacts(contactLists);
      setAllContacts(contactLists);
    });

    return () => unsubscribe();
  }, []);

  const filterContact = (e) => {
    const value = e.target.value.toLowerCase();
    if (!value) {
      setContacts(allContacts);
      return;
    }

    const filtered = allContacts.filter(
      (c) =>
        c.Name.toLowerCase().includes(value) ||
        c.Email.toLowerCase().includes(value),
    );
    setContacts(filtered);
  };

  return (
    <>
      <div className="m-auto max-w-[371px] px-2">
        <Navbar />
        <div className="relative flex items-center">
          <IoSearchSharp className="absolute ml-2 text-3xl text-white" />
          <input
            onChange={filterContact}
            placeholder="Search Contact"
            className="h-[40px] w-[295px] flex-grow rounded-md border border-white bg-transparent pl-10 text-2xl text-white placeholder-white outline-none"
          />
          <AiFillPlusCircle
            onClick={isOpen}
            className="ml-2 cursor-pointer rounded-full text-5xl text-white shadow-[4px_4px_8px_rgba(0,0,0,0.3)]"
          />
        </div>
        <div className="mt-7">
          {contacts.length <= 0 ? (
            <NoFound />
          ) : (
            contacts.map((con) => <ContectForm key={con.id} contact={con} />)
          )}
        </div>
      </div>
      <div>
        <AddUpdateContent isOpen={open} isClose={isClose} />
      </div>
      <ToastContainer position="bottom-center" />
    </>
  );
}

export default App;

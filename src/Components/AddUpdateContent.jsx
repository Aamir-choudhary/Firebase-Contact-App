import { Field, Form, Formik, ErrorMessage } from "formik";
import Model from "./Model.jsx";
import * as Yup from "yup";
import { addDoc, collection, doc, updateDoc } from "firebase/firestore";
import { db } from "../config/firebase.js";
import { toast } from "react-toastify";

function AddUpdateContent({ isOpen, isClose, isUpdate, contact }) {
  const addContact = async (contact) => {
    try {
      const contactRef = collection(db, "contact");
      await addDoc(contactRef, contact);
      console.log(contact.id);
      toast.success("Contact Added Successfully");
      isClose();
    } catch (error) {
      console.log(error);
    }
  };
  const updateContact = async (contact, id) => {
    try {
      const contactRef = doc(db, "contact", id);
      await updateDoc(contactRef, contact);
      toast.success("Contact Updated Successfully");
      isClose();
    } catch (error) {
      console.log(error);
    }
  };
  const validationSchema = Yup.object({
    Name: Yup.string()
      .trim("Name cannot be empty or spaces only")
      .min(3, "Name must be at least 3 characters")
      .required("Name is required"),
    Email: Yup.string()
      .trim("Email cannot be empty or spaces only")
      .email("Invalid email address")
      .required("Email is required"),
  });
  return (
    <div>
      <Model isOpen={isOpen} isClose={isClose}>
        <Formik
          initialValues={
            isUpdate
              ? {
                  Name: contact.Name,
                  Email: contact.Email,
                }
              : {
                  Name: "",
                  Email: "",
                }
          }
          validationSchema={validationSchema}
          enableReinitialize={true}
          onSubmit={(value, { resetForm }) => {
            isUpdate ? updateContact(value, contact.id) : addContact(value);
            resetForm(); // form clear after submit
          }}
        >
          <Form>
            <div className="flex flex-col items-center gap-3">
              {/* Name */}
              <div className="flex flex-col gap-1">
                <label htmlFor="Name">Name</label>
                <Field
                  name="Name"
                  className="h-10 w-[316px] rounded-lg border-2 pl-4 sm:w-80"
                />
                {/* ✅ Error message */}
                <ErrorMessage
                  name="Name"
                  component="p"
                  className="text-sm text-red-500"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1">
                <label htmlFor="Email">Email</label>
                <Field
                  name="Email"
                  className="h-10 w-[316px] rounded-lg border-2 pl-4 sm:w-80"
                />
                {/* ✅ Error message */}
                <ErrorMessage
                  name="Email"
                  component="p"
                  className="text-sm text-red-500"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end pt-4 pr-[5px] pb-3">
              <button
                type="submit"
                className="cursor-pointer rounded-lg border-2 bg-[#fcca3f] px-2"
              >
                {isUpdate ? "Update " : "Add "}Contact
              </button>
            </div>
          </Form>
        </Formik>
      </Model>
    </div>
  );
}

export default AddUpdateContent;

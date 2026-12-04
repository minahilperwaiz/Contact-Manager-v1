
import ContactForm from "../components/ContactForm";

function AddContact({ addContact }) {

    return (
        <div>
            <ContactForm addContact={addContact} />
        </div>
    );
}

export default AddContact;

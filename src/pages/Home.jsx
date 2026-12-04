
import ContactCard from "../components/ContactCard";

function Home({ contacts, deleteContact }) {
    return (
        <div>
            <h1>My Contacts</h1>

            {contacts.length === 0 ? (
                <p>No contacts added yet!</p>
            ) : (
                contacts.map((contact) => (
                    <ContactCard
                        key={contact.id}
                        contact={contact}
                        deleteContact={deleteContact}
                    />
                ))
            )}
        </div>
    );
}

export default Home;

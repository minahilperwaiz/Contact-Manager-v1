
function ContactCard({ contact, deleteContact }) {
    return (
        <div>
            <h3>{contact.name}</h3>

            <p>Email: {contact.email}</p>

            <p>Category: {contact.category}</p>

            <p>
                Favorite: {contact.favorite ? "❤️ Yes" : "No"}
            </p>

            <button
    onClick={() => {
        alert("Delete button clicked!");
        deleteContact(contact.id);
    }}
>
    Delete
</button>
        </div>
    );
}

export default ContactCard;

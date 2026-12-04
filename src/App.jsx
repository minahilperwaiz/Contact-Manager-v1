
import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import AddContact from "./Pages/AddContact";

function App() {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchContacts() {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/users"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch contacts");
                }

                const data = await response.json();

                const formattedContacts = data.map((user) => ({
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    category: "Other",
                    favorite: false
                }));

                setContacts(formattedContacts);

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchContacts();
    }, []);

    function addContact(newContact) {
        setContacts((previousContacts) => [
            ...previousContacts,
            {
                ...newContact,
                id: Date.now()
            }
        ]);
    }

    function deleteContact(id) {
        setContacts((previousContacts) =>
            previousContacts.filter(
                (contact) => contact.id !== id
            )
        );
    }

    return (
        <div>
            <Navbar />

            <Routes>
                <Route
                    path="/"
                    element={
                        loading ? (
                            <h2>Loading Contacts...</h2>
                        ) : error ? (
                            <h2>{error}</h2>
                        ) : (
                            <Home
                                contacts={contacts}
                                deleteContact={deleteContact}
                            />
                        )
                    }
                />

                <Route
                    path="/add-contact"
                    element={
                        <AddContact addContact={addContact} />
                    }
                />
            </Routes>
        </div>
    );
}

export default App;

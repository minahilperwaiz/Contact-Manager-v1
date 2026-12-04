
import { useForm } from "react-hook-form";

function ContactForm({ addContact }) {
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        defaultValues: {
            category: "Friend",
            favorite: false
        }
    });

    function onSubmit(data) {
        addContact(data);
        alert("Contact Added Successfully!");
    }

    return (
        <div>
            <h2>Add New Contact</h2>

            <form onSubmit={handleSubmit(onSubmit)}>
                <label>Name:</label>
                <input
                    type="text"
                    placeholder="Enter your name"
                    {...register("name", {
                        required: "Name is required"
                    })}
                />
                <p>{errors.name?.message}</p>

                <label>Email:</label>
                <input
                    type="email"
                    placeholder="Enter your email"
                    {...register("email", {
                        required: "Email is required"
                    })}
                />
                <p>{errors.email?.message}</p>

                <label>Category:</label>
                <select {...register("category")}>
                    <option value="Friend">Friend</option>
                    <option value="Family">Family</option>
                    <option value="Work">Work</option>
                    <option value="Other">Other</option>
                </select>

                <br /><br />

                <label>
                    <input
                        type="checkbox"
                        {...register("favorite")}
                    />
                    Favorite
                </label>

                <br /><br />

                <button type="submit">Add Contact</button>
            </form>
        </div>
    );
}

export default ContactForm;



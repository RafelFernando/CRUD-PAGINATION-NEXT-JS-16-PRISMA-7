import UpdateForm from "@/components/edit-form";
import { getContactsById } from "@/lib/data";
import { notFound } from "next/navigation";

export default async function UpdateContactPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params; // ✅ FIX
    const contact = await getContactsById(id);

    if (!contact) {
        notFound();
    }

    return (
        <div className="max-w-md mx-auto mt-5">
            <h1 className="text-2xl text-center mb-2">Update Contact</h1>
            <UpdateForm contact={contact} />
        </div>
    );
}
